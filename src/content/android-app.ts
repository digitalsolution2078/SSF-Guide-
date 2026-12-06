/**
 * The "SSF Guide Nepal" Android app (Trusted Web Activity in android/).
 *
 * The package name is permanent once the app is published on Google Play.
 * Fingerprints are the SHA-256 of the certificates allowed to open this site
 * full-screen (no browser address bar) — copy the "App signing key
 * certificate" SHA-256 from Play Console → Test and release → App integrity,
 * and optionally the upload key's. They can also be supplied at runtime as a
 * comma-separated ANDROID_CERT_SHA256 env var, without a code change.
 */
export const ANDROID_PACKAGE = "com.digitalsolutionnepal.ssfguide";

export const ANDROID_CERT_FINGERPRINTS: string[] = [
  // "AB:CD:…" — add the Play App Signing fingerprint here once the app exists in Play Console
];

const FINGERPRINT = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;

/** Normalise "ab cd…" / "abcd…" / "AB:CD:…" to the 32-byte colon form; drop anything else. */
export function normaliseFingerprint(raw: string): string | null {
  const hex = raw.replace(/[^0-9a-f]/gi, "").toUpperCase();
  if (hex.length !== 64) return null;
  const fp = hex.match(/.{2}/g)!.join(":");
  return FINGERPRINT.test(fp) ? fp : null;
}

export function assetLinkFingerprints(env: string | undefined = process.env.ANDROID_CERT_SHA256): string[] {
  const all = [...ANDROID_CERT_FINGERPRINTS, ...(env ?? "").split(",")]
    .map((s) => s.trim())
    .filter(Boolean)
    .map(normaliseFingerprint)
    .filter((fp): fp is string => fp !== null);
  return [...new Set(all)];
}

/** Body of /.well-known/assetlinks.json — empty list until a fingerprint is known. */
export function assetLinks(env?: string) {
  const fingerprints = assetLinkFingerprints(env);
  if (fingerprints.length === 0) return [];
  return [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: ANDROID_PACKAGE,
        sha256_cert_fingerprints: fingerprints,
      },
    },
  ];
}
