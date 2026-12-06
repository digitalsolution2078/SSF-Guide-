/** Reasons a user can give when reporting an AI chatbot answer. */
export const AI_REPORT_REASONS = ["WRONG", "OFFENSIVE", "OUTDATED", "OTHER"] as const;
export type AiReportReason = (typeof AI_REPORT_REASONS)[number];

export const AI_REPORT_REASON_LABEL: Record<AiReportReason, { ne: string; en: string }> = {
  WRONG: { ne: "गलत जानकारी", en: "Wrong information" },
  OUTDATED: { ne: "पुरानो जानकारी", en: "Out of date" },
  OFFENSIVE: { ne: "आपत्तिजनक वा अनुचित", en: "Offensive or inappropriate" },
  OTHER: { ne: "अन्य", en: "Something else" },
};
