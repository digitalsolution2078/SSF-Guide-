"use client";

import { useLocale } from "next-intl";
import { Icon } from "./icons";
import { trackEvent } from "@/lib/analytics";
import { toNe } from "@/content/ssf-stats";
import { ssfCourse, ssfCourseUrl, type SsfCourseTopic } from "@/content/ssf-course";

type Variant = "banner" | "card" | "inline";

/**
 * Promotes the free SSF Full Course 2026 — our main channel for SSF updates.
 * `placement` tags the link (UTM + analytics) with where it was clicked;
 * `topic` names the chapter that matches the page the reader is on.
 */
export function SsfCourseCta({
  placement,
  variant = "card",
  topic,
  className = "",
}: {
  placement: string;
  variant?: Variant;
  topic?: SsfCourseTopic;
  className?: string;
}) {
  const isEn = useLocale() === "en";
  const n = (s: string | number) => (isEn ? String(s) : toNe(String(s)));
  const href = ssfCourseUrl(placement);
  const onClick = () => trackEvent("cta_click", { cta: "ssf_course", location: placement, topic });

  const title = isEn ? ssfCourse.titleEn : ssfCourse.titleNe;
  const facts = isEn
    ? `${ssfCourse.lessons} lessons · ${ssfCourse.durationEn} · certificate · free`
    : `${n(ssfCourse.lessons)} पाठ · ${ssfCourse.durationNe} · प्रमाणपत्र · निःशुल्क`;
  const chapter = topic ? ssfCourse.chapterFor[topic] : undefined;
  const chapterLine = chapter
    ? isEn
      ? `Chapter ${chapter.no}, “${chapter.en}”, covers this topic in ${chapter.lessons} video lessons.`
      : `यही विषय अध्याय ${n(chapter.no)} “${chapter.ne}” मा ${n(chapter.lessons)} वटा भिडियो पाठमा छ।`
    : null;
  const pitch = isEn
    ? "Everything about SSF — and every new update — now lives in this course: registration, contribution, KYC, treatment claims, loans and pension, with separate sections for formal, informal, self-employed and foreign-employment workers."
    : "SSF का सबै कुरा र पछिल्ला अपडेट अब यही कोर्समा: दर्ता, योगदान, KYC, उपचार क्लेम, ऋण र पेन्सन — औपचारिक, अनौपचारिक, स्वरोजगार र वैदेशिक रोजगारका लागि छुट्टाछुट्टै खण्डसहित।";
  const cta = isEn ? "Start the free course" : "निःशुल्क कोर्स सुरु गर्नुहोस्";
  const linkProps = { href, target: "_blank", rel: "noopener", onClick } as const;

  if (variant === "inline") {
    return (
      <a
        {...linkProps}
        className={`group flex items-center gap-3 rounded-2xl border border-primary-200 bg-primary-50/60 px-4 py-3 text-sm transition hover:border-primary-400 hover:bg-primary-50 ${className}`}
      >
        <span className="icon-tile h-9 w-9 bg-white">
          <Icon name="grad" size={18} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-ink-900">
            {isEn ? "Free course: " : "निःशुल्क कोर्स: "}
            {title}
          </span>
          <span className="block text-xs text-ink-500">{chapterLine ?? facts}</span>
        </span>
        <Icon name="arrowUpRight" size={18} className="shrink-0 text-primary-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    );
  }

  if (variant === "banner") {
    return (
      <section className={`overflow-hidden rounded-3xl bg-gradient-to-br from-primary-800 to-primary-950 text-white ${className}`}>
        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1.4fr_1fr] md:items-center md:p-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-eyebrow text-action-200">
              <Icon name="grad" size={14} />
              {isEn ? "Free course · our SSF update channel" : "निःशुल्क कोर्स · SSF अपडेटको मुख्य माध्यम"}
            </span>
            <h2 className="mt-4 text-2xl text-white md:text-3xl">{title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-100 md:text-base">{pitch}</p>
            {chapterLine && <p className="mt-2 text-sm text-primary-200">{chapterLine}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a {...linkProps} className="btn-accent btn-lg">
                {cta}
                <Icon name="arrowUpRight" size={18} />
              </a>
              <span className="text-sm text-primary-200">
                {isEn ? `by ${ssfCourse.instructor}` : `प्रशिक्षक: ${ssfCourse.instructor}`}
              </span>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[
              { v: n(ssfCourse.chapters), l: isEn ? "chapters" : "अध्याय" },
              { v: n(ssfCourse.lessons), l: isEn ? "video lessons" : "भिडियो पाठ" },
              { v: isEn ? ssfCourse.durationEn : ssfCourse.durationNe, l: isEn ? "of video" : "भिडियो" },
              { v: isEn ? "Free" : "निःशुल्क", l: isEn ? "with certificate" : "प्रमाणपत्रसहित" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-white/10 px-4 py-3">
                <dt className="sr-only">{s.l}</dt>
                <dd className="text-lg font-bold leading-tight text-white">{s.v}</dd>
                <dd className="text-xs text-primary-200">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  // card
  return (
    <aside className={`card border-primary-200 bg-gradient-to-br from-primary-50 to-white p-5 sm:p-6 ${className}`}>
      <div className="flex items-start gap-4">
        <span className="icon-tile">
          <Icon name="grad" size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <span className="eyebrow">{isEn ? "Free course · SSF updates" : "निःशुल्क कोर्स · SSF अपडेट"}</span>
          <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-ink-900">{title}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{chapterLine ?? pitch}</p>
          <p className="mt-2 text-xs text-ink-500">{facts}</p>
          <a {...linkProps} className="btn-primary mt-4">
            {cta}
            <Icon name="arrowUpRight" size={16} />
          </a>
        </div>
      </div>
    </aside>
  );
}
