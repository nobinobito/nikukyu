// Keep the ID out of static pages, client bundles and cacheable GET responses.
// This endpoint limits indexing, not access. The salon ID is not a password.
const salonId = "93163759";

export function POST() {
  return Response.json({ id: salonId }, {
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nosnippet",
    },
  });
}
