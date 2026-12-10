import { readJson, sendToSheet } from "@/lib/sheet";

// RSVP form → "RSVP" tab of the spreadsheet
export async function POST(req: Request) {
  const body = await readJson<{ name?: string; attending?: string; guests?: number; invitedAs?: string }>(req);
  if (!body) return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });

  if (!body.name?.trim() || (body.attending !== "yes" && body.attending !== "no")) {
    return Response.json({ ok: false, error: "Name and attendance are required." }, { status: 400 });
  }

  return sendToSheet({
    type: "rsvp",
    name: body.name,
    attending: body.attending,
    guests: body.guests,
    invitedAs: body.invitedAs ?? "",
  });
}
