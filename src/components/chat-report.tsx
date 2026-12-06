"use client";

import { useActionState, useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { Icon } from "./icons";
import { reportAiAnswerAction, type AiReportState } from "@/app/actions/report-ai-answer";
import { AI_REPORT_REASONS, AI_REPORT_REASON_LABEL, type AiReportReason } from "@/lib/ai-report";
import { trackEvent } from "@/lib/analytics";

/**
 * "Report this answer" for one AI reply — lets users flag wrong or offensive
 * AI output without leaving the app (Google Play generative-AI policy).
 */
export function ChatReport({ question, answer }: { question: string; answer: string }) {
  const locale = useLocale();
  const isEn = locale === "en";
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<AiReportReason | null>(null);
  const [state, action, pending] = useActionState<AiReportState, FormData>(reportAiAnswerAction, { status: "idle" });

  useEffect(() => {
    if (state.status === "ok") trackEvent("ai_report", { reason: reason ?? undefined });
  }, [state.status, reason]);

  if (state.status === "ok") {
    return (
      <p className="flex items-center gap-1.5 text-xs text-ink-500" role="status">
        <Icon name="checkCircle" size={14} className="text-emerald-600" />
        {isEn ? "Thanks — reported. We'll review this answer." : "धन्यवाद — रिपोर्ट पठाइयो। हामी यो उत्तर जाँच्नेछौं।"}
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1 text-xs text-ink-400 transition hover:text-red-600"
        aria-label={isEn ? "Report this answer" : "यो उत्तर रिपोर्ट गर्नुहोस्"}
      >
        <Icon name="flag" size={12} />
        {isEn ? "Report" : "रिपोर्ट गर्नुहोस्"}
      </button>
    );
  }

  return (
    <form action={action} className="rounded-xl border border-ink-200 bg-white p-3 text-sm">
      <p className="font-semibold text-ink-900">
        {isEn ? "What's wrong with this answer?" : "यो उत्तरमा के समस्या छ?"}
      </p>
      <input type="hidden" name="question" value={question.slice(0, 500)} />
      <input type="hidden" name="answer" value={answer.slice(0, 4_000)} />
      <input type="hidden" name="locale" value={isEn ? "en" : "ne"} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup">
        {AI_REPORT_REASONS.map((r) => (
          <label key={r} className={`chip cursor-pointer text-xs ${reason === r ? "chip-active" : ""}`}>
            <input
              type="radio"
              name="reason"
              value={r}
              className="sr-only"
              checked={reason === r}
              onChange={() => setReason(r)}
              required
            />
            {isEn ? AI_REPORT_REASON_LABEL[r].en : AI_REPORT_REASON_LABEL[r].ne}
          </label>
        ))}
      </div>
      <textarea
        name="note"
        rows={2}
        maxLength={500}
        placeholder={isEn ? "Optional: tell us more" : "चाहे थप लेख्नुहोस् (ऐच्छिक)"}
        className="input mt-2 text-sm"
      />
      {state.status === "error" && state.message && <p className="mt-2 text-xs text-red-600">{state.message}</p>}
      <div className="mt-2 flex items-center gap-2">
        <button type="submit" disabled={!reason || pending} className="btn-primary btn-sm">
          {pending ? (isEn ? "Sending…" : "पठाउँदै…") : isEn ? "Send report" : "रिपोर्ट पठाउनुहोस्"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="btn-ghost btn-sm">
          {isEn ? "Cancel" : "रद्द"}
        </button>
      </div>
      <p className="mt-2 text-[11px] text-ink-400">
        {isEn
          ? "Your question and this answer are sent with the report. No name or phone number is attached."
          : "रिपोर्टसँग तपाईंको प्रश्न र यो उत्तर पठाइन्छ — नाम वा फोन नम्बर पठाइँदैन।"}
      </p>
    </form>
  );
}
