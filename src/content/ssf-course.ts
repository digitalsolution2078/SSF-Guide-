/**
 * Digital Solution's free "Social Security Fund Full Course 2026" on the
 * learn.digitalsolutionnepal.com LMS — the channel we now use to keep people
 * updated about SSF. Every mention on this site reads from here, so a change of
 * URL, lesson count or wording happens in one place.
 *
 * Facts read from the course page on 2026-12-04.
 */

export const SSF_COURSE_URL =
  "https://learn.digitalsolutionnepal.com/courses/social-security-fund-full-course-2026";

export const ssfCourse = {
  titleEn: "Social Security Fund (SSF) Full Course 2026",
  titleNe: "सामाजिक सुरक्षा कोष (SSF) पूर्ण कोर्स २०२६",
  instructor: "Rabin Paudel",
  chapters: 16,
  lessons: 75,
  durationEn: "5 h 59 min",
  durationNe: "५ घण्टा ५९ मिनेट",
  free: true,
  certificate: true,
  /** Chapter numbers people are most often sent to from a specific page. */
  chapterFor: {
    foreign: { no: 13, lessons: 17, ne: "वैदेशिक रोजगारमा रहेकाहरूका लागि SSF", en: "SSF for workers in foreign employment" },
    loans: { no: 8, lessons: 4, ne: "SSF बाट ऋण", en: "Loans from SSF" },
    health: { no: 5, lessons: 9, ne: "स्वास्थ्य उपचार र मेडिकल सुविधा", en: "Treatment and medical benefits" },
    claims: { no: 6, lessons: 4, ne: "मातृत्व, दुर्घटना र आश्रित परिवार सुरक्षा", en: "Maternity, accident and dependent-family protection" },
    contribution: { no: 3, lessons: 5, ne: "योगदान रकम: हिसाब, बाँडफाँड र भुक्तानी", en: "Contribution: calculation, split and payment" },
    employer: { no: 2, lessons: 2, ne: "SSF मा आबद्धता र दर्ता", en: "Joining and registering with SSF" },
    kyc: { no: 4, lessons: 6, ne: "KYC र प्रोफाइल अद्यावधिक", en: "KYC and profile updates" },
    intro: { no: 1, lessons: 8, ne: "सामाजिक सुरक्षा कोषको परिचय", en: "Introduction to the Social Security Fund" },
    pension: { no: 7, lessons: 2, ne: "६० वर्षपछि योगदान र पेन्सन", en: "Contribution and pension after 60" },
    jobLeaving: { no: 9, lessons: 3, ne: "जागिर छाड्दा SSF", en: "SSF when you leave a job" },
    formal: { no: 10, lessons: 3, ne: "औपचारिक क्षेत्रका कर्मचारीका लागि SSF", en: "SSF for formal-sector employees" },
    informal: { no: 11, lessons: 1, ne: "अनौपचारिक क्षेत्रका कामदारका लागि SSF", en: "SSF for informal-sector workers" },
    selfEmployed: { no: 12, lessons: 2, ne: "स्वरोजगार व्यक्तिका लागि SSF", en: "SSF for the self-employed" },
    compare: { no: 14, lessons: 3, ne: "SSF र अन्य बचत तथा बीमा विकल्पको तुलना", en: "SSF vs other savings and insurance" },
    problems: { no: 15, lessons: 2, ne: "SSF का सामान्य समस्या र समाधान", en: "Common SSF problems and fixes" },
  },
} as const;

export type SsfCourseTopic = keyof typeof ssfCourse.chapterFor;

// Order matters — the first match wins, so specific topics come before the
// broad ones. Devanagari "योगदान" is deliberately not matched: posts tagged
// "योगदानकर्ता" (contributor) are rarely about the contribution chapter.
const TOPIC_PATTERNS: [SsfCourseTopic, RegExp][] = [
  ["foreign", /foreign|baideshik|bidesh|migrant|वैदेशिक|विदेश/i],
  ["loans", /sapati|loan|ghaderi|सापटी|ऋण|कर्जा/i],
  // KYC before claims: the KYC guide's slug also contains "claim".
  ["kyc", /kyc|profile/i],
  ["health", /swasthya|medical|hospital|\bupachar|ghatak|birami|स्वास्थ्य|उपचार|अस्पताल/i],
  ["claims", /claim|maternity|accident|dependent|sutkeri|durghatana|ashaktata|mrityu|दाबी|मातृत्व|दुर्घटना|आश्रित|अशक्तता|मृत्यु/i],
  ["problems", /nabujhae|nadekh|dui-ssn|samasya|समस्या/i],
  // compare and job-leaving before pension: both kinds of page also mention pension.
  ["compare", /-vs-|\bvs\b|\bcit\b|\bsip\b|tulana|तुलना/i],
  ["jobLeaving", /jagir|job-leav|जागिर/i],
  ["pension", /pension|retirement|60-pachhi|पेन्सन/i],
  // "Contributing through two employers" is a contribution lesson (ch. 3).
  ["contribution", /dui-rojgardata/i],
  ["employer", /employer|thekka|रोजगारदाता|ठेकेदार|ठेक्का/i],
  // informal before formal: "अनौपचारिक" contains "औपचारिक".
  ["informal", /informal|anaupacharik|अनौपचारिक/i],
  ["selfEmployed", /self-employed|swarojgar|freelanc|स्वरोजगार/i],
  ["formal", /\bformal\b|औपचारिक/i],
  ["contribution", /yogdan|contribution|pratishat|percent|talab-anusar|katinchha/i],
  ["intro", /bhaneko-ke-ho|parichaya|judane|fayada/i],
];

/** Best-matching course chapter for a page, from its slug, tags or title. */
export function courseTopicFor(...texts: (string | undefined)[]): SsfCourseTopic | undefined {
  const hay = texts.filter(Boolean).join(" ");
  return TOPIC_PATTERNS.find(([, re]) => re.test(hay))?.[0];
}

/**
 * Course link tagged with where on this site it was clicked, so the LMS
 * analytics show which placement brings learners.
 */
export function ssfCourseUrl(placement: string): string {
  const p = new URLSearchParams({
    utm_source: "ssf-guide",
    utm_medium: "referral",
    utm_campaign: "ssf-course-2026",
    utm_content: placement,
  });
  return `${SSF_COURSE_URL}?${p.toString()}`;
}
