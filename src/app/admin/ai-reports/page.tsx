import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/admin-auth";
import { prisma } from "@/lib/db";
import { AI_REPORT_REASON_LABEL, type AiReportReason } from "@/lib/ai-report";

export const metadata = { title: "AI Answer Reports", robots: { index: false } };
export const dynamic = "force-dynamic";

async function setStatus(formData: FormData, status: "OPEN" | "RESOLVED") {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const id = String(formData.get("id"));
  const before = await prisma.aiAnswerReport.findUnique({ where: { id } });
  if (!before) return;
  await prisma.aiAnswerReport.update({ where: { id }, data: { status } });
  await prisma.auditLog.create({
    data: {
      actorId: session.userId,
      action: `AI_REPORT_${status}`,
      entity: "AiAnswerReport",
      entityId: id,
      before: { status: before.status },
      after: { status },
    },
  });
  revalidatePath("/admin/ai-reports");
}

async function resolveAction(formData: FormData) {
  "use server";
  await setStatus(formData, "RESOLVED");
}

async function reopenAction(formData: FormData) {
  "use server";
  await setStatus(formData, "OPEN");
}

async function deleteAction(formData: FormData) {
  "use server";
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const id = String(formData.get("id"));
  const before = await prisma.aiAnswerReport.findUnique({ where: { id } });
  if (!before) return;
  await prisma.aiAnswerReport.delete({ where: { id } }).catch(() => {});
  await prisma.auditLog.create({
    data: {
      actorId: session.userId,
      action: "AI_REPORT_DELETE",
      entity: "AiAnswerReport",
      entityId: id,
      before: { reason: before.reason, status: before.status, question: before.question },
    },
  });
  revalidatePath("/admin/ai-reports");
}

function reasonLabel(reason: string) {
  const l = AI_REPORT_REASON_LABEL[reason as AiReportReason];
  return l ? `${l.ne} · ${l.en}` : reason;
}

export default async function AiReportsPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const rows = await prisma.aiAnswerReport.findMany({
    orderBy: [{ status: "asc" }, { createdAt: "desc" }], // OPEN sorts before RESOLVED
    take: 300,
  });
  const open = rows.filter((r) => r.status === "OPEN").length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mt-2 text-2xl font-medium text-ink-900">🚩 AI Answer Reports</h1>
      <p className="mt-1 text-sm text-ink-500">
        प्रयोगकर्ताले chat मा “रिपोर्ट गर्नुहोस्” थिचेर पठाएका AI उत्तर। गलत वा पुरानो जानकारी भए सम्बन्धित guide /
        FAQ / AI Knowledge सच्याउनुहोस्, अनि Resolve गर्नुहोस्। (Google Play को generative-AI नियमअनुसार यो सुविधा
        अनिवार्य छ।)
      </p>

      <div className="mt-5 flex flex-wrap gap-3 text-sm">
        <span className="rounded-full bg-red-50 px-3 py-1 font-semibold text-red-700">{open} open</span>
        <span className="rounded-full bg-ink-100 px-3 py-1 text-ink-600">{rows.length} total (latest 300)</span>
      </div>

      {rows.length === 0 ? (
        <p className="mt-8 rounded-xl border border-ink-200 bg-white p-6 text-center text-ink-500">
          अहिलेसम्म कुनै AI उत्तर रिपोर्ट भएको छैन। 🎉
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {rows.map((r) => (
            <li
              key={r.id}
              className={`rounded-xl border bg-white p-4 ${r.status === "OPEN" ? "border-red-200" : "border-ink-200 opacity-75"}`}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`rounded-full px-2 py-0.5 font-semibold ${
                    r.status === "OPEN" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {r.status}
                </span>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 font-semibold text-amber-800">{reasonLabel(r.reason)}</span>
                <span className="text-ink-400">
                  {r.createdAt.toISOString().slice(0, 16).replace("T", " ")} · {r.locale ?? "—"}
                </span>
              </div>
              {r.question && (
                <p className="mt-3 text-sm text-ink-900">
                  <span className="font-semibold">प्रश्न: </span>
                  {r.question}
                </p>
              )}
              <details className="mt-2">
                <summary className="cursor-pointer text-sm text-primary-700">AI उत्तर हेर्नुहोस्</summary>
                <p className="mt-2 whitespace-pre-wrap rounded-lg bg-ink-50 p-3 text-sm text-ink-700">{r.answer}</p>
              </details>
              {r.note && <p className="mt-2 text-sm text-ink-700">“{r.note}”</p>}
              <div className="mt-3 flex gap-2">
                <form action={r.status === "OPEN" ? resolveAction : reopenAction}>
                  <input type="hidden" name="id" value={r.id} />
                  <button className="rounded-lg border border-emerald-300 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50">
                    {r.status === "OPEN" ? "✓ Resolve" : "Reopen"}
                  </button>
                </form>
                <form action={deleteAction}>
                  <input type="hidden" name="id" value={r.id} />
                  <button className="rounded-lg border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50">Delete</button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
