/** Liveness probe for the frontend server (used by Docker and uptime checks). */
export function GET() {
  return Response.json({ status: "ok", service: "baby-studio-frontend" });
}
