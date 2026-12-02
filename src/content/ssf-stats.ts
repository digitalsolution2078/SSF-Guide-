/**
 * Headline SSF figures — transcribed from the Fund's "दैनिक संक्षेप रिपोर्ट"
 * image published at ssf.gov.np/summary-report (report dated वि.सं. २०८३ मंसिर १०,
 * Thursday 2026-11-26). Province and scheme rows were checked to sum to the
 * printed totals. Update when the Fund publishes a newer report; keep the date
 * fields in sync.
 */

export const SSF_STATS_AS_OF_BS = "२०८३ मंसिर १०";
export const SSF_STATS_AS_OF_ISO = "2026-11-26";
export const SSF_STATS_SOURCE_URL = "https://ssf.gov.np/summary-report";

export const ssfStats = {
  employers: 24_006,
  contributors: {
    formal: 800_436,
    foreign: 2_500_852,
    informal: 1_210,
    selfEmployed: 1_588,
    total: 3_304_086,
  },
  /** NPR, total contribution collected to date (१३३ अर्ब २६ करोड) */
  collectionNpr: 133_26_00_00_000,
  claims: {
    /** number of contributors who have claimed */
    claimants: 332_873,
    /** number of claims paid */
    paid: 1_521_959,
    /** NPR paid out (२३ अर्ब २६ करोड — sum of the four scheme rows) */
    paidNpr: 23_26_00_00_000,
  },
  formalByProvince: {
    koshi: { employers: 2_769, contributors: 93_373 },
    madhesh: { employers: 1_321, contributors: 38_610 },
    bagmati: { employers: 15_551, contributors: 577_800 },
    gandaki: { employers: 1_487, contributors: 37_941 },
    lumbini: { employers: 2_184, contributors: 41_998 },
    karnali: { employers: 314, contributors: 4_534 },
    sudurpashchim: { employers: 380, contributors: 6_180 },
  },
} as const;

const NE_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

/** 3243701 → "३२.४ लाख" / "32.4 lakh" */
export function formatLakh(n: number, isEn: boolean): string {
  const lakh = n / 100_000;
  const s = lakh >= 100 ? Math.round(lakh).toString() : lakh.toFixed(1).replace(/\.0$/, "");
  return isEn ? `${s} lakh` : `${toNe(s)} लाख`;
}

/** 12964e7 → "रु. १२९.६४ अर्ब" / "Rs 129.64 arab" */
export function formatArab(npr: number, isEn: boolean): string {
  const arab = npr / 1_00_00_00_000;
  const s = arab.toFixed(2).replace(/\.?0+$/, "");
  return isEn ? `Rs ${s} arab` : `रु. ${toNe(s)} अर्ब`;
}

export function formatCount(n: number, isEn: boolean): string {
  const s = n.toLocaleString("en-IN");
  return isEn ? s : toNe(s);
}

export function toNe(s: string): string {
  return s.replace(/[0-9]/g, (d) => NE_DIGITS[Number(d)]);
}
