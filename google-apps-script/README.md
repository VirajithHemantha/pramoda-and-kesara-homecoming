# RSVP & Wishes → Google Sheet

Replies and wishes from the site are saved to
[this spreadsheet](https://docs.google.com/spreadsheets/d/1U6uDF8a5zhTVcJeQmQTpqT-mEr1kkMlMDUoDDyDwiM0/edit),
each in its own tab (created automatically with headers):

- **RSVP**: Timestamp · Name · Attending · Guests · Invited As
- **Wishes**: Timestamp · Name · Wish · Invited As

"Invited As" is the guest name from their personal invite link, blank for the general link.
Wishes are only saved to the sheet; they are never shown on the invitation.

## One-time setup

1. Open the spreadsheet → **Extensions → Apps Script**.
2. Delete the sample code, paste in everything from `Code.gs`, and save.
3. In the function dropdown pick **setup** → **Run**. Approve the permission prompt
   (Advanced → Go to project → Allow). The RSVP and Wishes tabs and headers are created.
4. **Deploy → New deployment** → type **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   → **Deploy**, then copy the **Web app URL** (ends in `/exec`).
5. Put the URL in `rsvpScriptUrl` in `lib/wedding.ts`
   (or set the `RSVP_SCRIPT_URL` environment variable in Vercel, which takes priority).

## Changing the script later

After editing `Code.gs`, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**
so the same URL keeps working.
