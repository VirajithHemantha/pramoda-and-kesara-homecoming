import { wedding } from "@/lib/wedding";

// Forwards a submission to the Google Apps Script web app (google-apps-script/Code.gs),
// which writes it to the "RSVP" or "Wishes" tab of the spreadsheet.
export async function sendToSheet(payload: Record<string, unknown>): Promise<Response> {
  const url = process.env.RSVP_SCRIPT_URL || wedding.rsvpScriptUrl;
  if (!url) return Response.json({ ok: false, error: "The sheet is not connected yet." }, { status: 500 });

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
    const result = await res.json();
    return Response.json(result, { status: result.ok ? 200 : 502 });
  } catch {
    return Response.json({ ok: false, error: "Could not reach the sheet." }, { status: 502 });
  }
}

export async function readJson<T>(req: Request): Promise<T | null> {
  try {
    return (await req.json()) as T;
  } catch {
    return null;
  }
}
