import { readJson, sendToSheet } from "@/lib/sheet";

// Wishes form → "Wishes" tab of the spreadsheet. Wishes are private to the couple:
// they are only saved to the sheet and never shown on the site.
export async function POST(req: Request) {
  const body = await readJson<{ name?: string; message?: string; invitedAs?: string }>(req);
  if (!body) return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });

  if (!body.name?.trim() || !body.message?.trim()) {
    return Response.json({ ok: false, error: "Name and wish are required." }, { status: 400 });
  }

  return sendToSheet({
    type: "wish",
    name: body.name,
    message: body.message,
    invitedAs: body.invitedAs ?? "",
  });
}
