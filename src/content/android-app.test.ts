import { describe, expect, it } from "vitest";
import { ANDROID_PACKAGE, assetLinkFingerprints, assetLinks, normaliseFingerprint } from "./android-app";

const FP = "14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5";

describe("normaliseFingerprint", () => {
  it("accepts colon, space or plain hex in any case", () => {
    expect(normaliseFingerprint(FP)).toBe(FP);
    expect(normaliseFingerprint(FP.toLowerCase())).toBe(FP);
    expect(normaliseFingerprint(FP.replace(/:/g, ""))).toBe(FP);
    expect(normaliseFingerprint(FP.replace(/:/g, " "))).toBe(FP);
  });

  it("rejects anything that is not a SHA-256", () => {
    expect(normaliseFingerprint("AB:CD")).toBeNull();
    expect(normaliseFingerprint("")).toBeNull();
    expect(normaliseFingerprint(FP + ":00")).toBeNull();
  });
});

describe("assetLinks", () => {
  it("is an empty list until a fingerprint is configured", () => {
    expect(assetLinks("")).toEqual([]);
  });

  it("builds the Digital Asset Links statement from the env, de-duplicated", () => {
    expect(assetLinkFingerprints(`${FP}, ${FP.toLowerCase()}, not-a-key`)).toEqual([FP]);
    const [statement] = assetLinks(FP);
    expect(statement.relation).toEqual(["delegate_permission/common.handle_all_urls"]);
    expect(statement.target).toEqual({
      namespace: "android_app",
      package_name: ANDROID_PACKAGE,
      sha256_cert_fingerprints: [FP],
    });
  });
});
