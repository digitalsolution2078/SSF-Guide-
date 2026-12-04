import { describe, expect, it } from "vitest";
import { SSF_COURSE_URL, courseTopicFor, ssfCourse, ssfCourseUrl } from "./ssf-course";

describe("ssfCourseUrl", () => {
  it("tags the course link with where it was clicked", () => {
    const url = new URL(ssfCourseUrl("footer"));
    expect(`${url.origin}${url.pathname}`).toBe(SSF_COURSE_URL);
    expect(url.searchParams.get("utm_source")).toBe("ssf-guide");
    expect(url.searchParams.get("utm_campaign")).toBe("ssf-course-2026");
    expect(url.searchParams.get("utm_content")).toBe("footer");
  });
});

describe("courseTopicFor", () => {
  it("sends foreign-employment pages to the foreign chapter even when they mention contribution", () => {
    expect(courseTopicFor("baideshik-rojgar-ssf-20-pratishat-chhut-suvidha", "वैदेशिक रोजगार योगदान")).toBe("foreign");
    expect(courseTopicFor("foreign-employment-guide")).toBe("foreign");
  });

  it("maps pages to their matching chapter", () => {
    expect(courseTopicFor("ssf-ghaderi-karja-ded-crore-nepal", "सापटी")).toBe("loans");
    expect(courseTopicFor("swasthya-bima-ki-ssf-medical")).toBe("health");
    expect(courseTopicFor("claim-reject-samadhan")).toBe("claims");
    expect(courseTopicFor("sarkari-thekka-shramik-ssf-anivarya-2083", "रोजगारदाता")).toBe("employer");
    expect(courseTopicFor("yogdan-kasari-calculate-huncha")).toBe("contribution");
    expect(courseTopicFor("pension-ra-retirement-guide")).toBe("pension");
    expect(courseTopicFor("ssf-yogdan-nabujhae-ke-huncha", "रोजगारदाता")).toBe("problems");
    expect(courseTopicFor("ssf-bhaneko-ke-ho")).toBe("intro");
  });

  it("resolves the overlaps that once picked the wrong chapter", () => {
    // slug contains "claim" but it is the KYC guide
    expect(courseTopicFor("kyc-profile-claim-guide")).toBe("kyc");
    // "anaupacharik" (informal) contains "upachar" (treatment)
    expect(courseTopicFor("anaupacharik-kshetra-ssf-11-pratishat")).toBe("informal");
    // "informal" contains "formal"
    expect(courseTopicFor("informal")).toBe("informal");
    expect(courseTopicFor("formal")).toBe("formal");
    // comparison and job-leaving pages also talk about pension
    expect(courseTopicFor("ssf-vs-sanchaya-kosh-cit", "पेन्सन")).toBe("compare");
    expect(courseTopicFor("jagir-chadepachi-ke-huncha", "pension-retirement")).toBe("jobLeaving");
    // disability percentage is a claims topic, not contribution
    expect(courseTopicFor("ashaktata-pratishat")).toBe("claims");
  });

  it("returns undefined for broad posts so the general pitch is shown", () => {
    // tagged "योगदानकर्ता" (contributor) but about the Fund as a whole
    expect(courseTopicFor("ssf-9th-social-security-day-2083-pragati", "योगदानकर्ता तथ्यांक")).toBeUndefined();
    expect(courseTopicFor("aayakar-budget-2083-84-talabdar")).toBeUndefined();
    expect(courseTopicFor(undefined)).toBeUndefined();
  });

  it("only points to chapters that exist in the course", () => {
    for (const ch of Object.values(ssfCourse.chapterFor)) {
      expect(ch.no).toBeGreaterThanOrEqual(1);
      expect(ch.no).toBeLessThanOrEqual(ssfCourse.chapters);
      expect(ch.lessons).toBeGreaterThan(0);
    }
  });
});
