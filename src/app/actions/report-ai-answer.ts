"use server";

import { createHash } from "node:crypto";
import { z } from "zod";
import { headers } from "next/headers";
import { prisma } from "@/lib/db";
import { AI_REPORT_REASONS } from "@/lib/ai-report";

// In-app reporting of AI chatbot answers (Google Play generative-AI policy).
// Per-IP limiter (shared-nothing; fine for a single instance). The IP itself is
// never stored — only a sha256 hash goes into AiAnswerReport.ipHash.
const WINDOW_MS = 3600_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

const schema = z.object({
  question: z.string().trim().max(500).optional().or(z.literal("")),
  answer: z.string().trim().min(1).max(4_000),
  reason: z.enum(AI_REPORT_REASONS),
  note: z.string().trim().max(500).optional().or(z.literal("")),
  locale: z.enum(["ne", "en"]).optional(),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
});

export interface AiReportState {
  status: "idle" | "ok" | "error";
  message?: string;
}

export async function reportAiAnswerAction(_prev: AiReportState, formData: FormData): Promise<AiReportState> {
  const isEn = formData.get("locale") === "en";
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const ipHash = createHash("sha256").update(ip).digest("hex");

  const now = Date.now();
  const recent = (hits.get(ipHash) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ipHash, recent);
  if (hits.size > 10_000) hits.clear();
  if (recent.length > MAX_PER_WINDOW) {
    return {
      status: "error",
      message: isEn
        ? "Too many reports from this connection — please try again in an hour."
        : "यो connection बाट धेरै report पठाइयो — कृपया एक घण्टापछि प्रयास गर्नुहोस्।",
    };
  }

  const parsed = schema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return {
      status: "error",
      message: isEn
        ? "Please pick a reason (and keep the note under 500 characters)."
        : "कृपया कारण छान्नुहोस् (र टिप्पणी ५०० अक्षरभित्र राख्नुहोस्)।",
    };
  }
  const d = parsed.data;
  if (d.website) return { status: "ok" }; // honeypot: silently accept

  try {
    await prisma.aiAnswerReport.create({
      data: {
        question: d.question || "",
        answer: d.answer,
        reason: d.reason,
        note: d.note ? d.note : null,
        locale: d.locale ?? null,
        ipHash,
      },
    });
  } catch {
    return {
      status: "error",
      message: isEn
        ? "Could not send the report right now — please try again."
        : "अहिले report पठाउन सकिएन — कृपया फेरि प्रयास गर्नुहोस्।",
    };
  }
  return { status: "ok" };
}
