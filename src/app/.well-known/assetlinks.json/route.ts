import { assetLinks } from "@/content/android-app";

// Read the env at request time so a fingerprint added on the server takes
// effect after a restart, without a rebuild.
export const dynamic = "force-dynamic";

/** Digital Asset Links: lets the Android app open this site full-screen. */
export function GET() {
  return Response.json(assetLinks(), {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
