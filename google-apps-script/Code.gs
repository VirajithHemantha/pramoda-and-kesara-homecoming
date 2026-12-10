// RSVP + Wishes receiver for the Kesara & Pramoda homecoming site.
// Paste this into Extensions > Apps Script of the spreadsheet, then deploy as a web app
// (see google-apps-script/README.md).
//
// The site posts JSON with a "type" field:
//   { type: "rsvp", name, attending: "yes" | "no", guests, invitedAs }
//   { type: "wish", name, message, invitedAs }
// Each type is written to its own tab. Tabs and headers are created automatically.

const SPREADSHEET_ID = "1U6uDF8a5zhTVcJeQmQTpqT-mEr1kkMlMDUoDDyDwiM0";

const SHEETS = {
  rsvp: {
    name: "RSVP",
    headers: ["Timestamp", "Name", "Attending", "Guests", "Invited As"],
    widths: [170, 200, 100, 80, 200],
  },
  wish: {
    name: "Wishes",
    headers: ["Timestamp", "Name", "Wish", "Invited As"],
    widths: [170, 200, 420, 200],
  },
};

// Run once from the editor: creates both tabs with styled headers. Safe to run again.
function setup() {
  Object.keys(SHEETS).forEach(function (key) { getSheet_(key); });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const type = data.type === "wish" ? "wish" : "rsvp";
    const name = clean_(data.name, 120);
    const invitedAs = clean_(data.invitedAs, 120);
    if (!name) return json_({ ok: false, error: "Name is required." });

    if (type === "wish") {
      const message = clean_(data.message, 1000);
      if (!message) return json_({ ok: false, error: "Wish is required." });
      getSheet_("wish").appendRow([new Date(), name, message, invitedAs]);
      return json_({ ok: true });
    }

    const attending = data.attending === "yes" ? "Yes" : data.attending === "no" ? "No" : "";
    if (!attending) return json_({ ok: false, error: "Attendance is required." });
    const guests = attending === "Yes" ? Math.min(Math.max(parseInt(data.guests, 10) || 1, 1), 20) : 0;
    getSheet_("rsvp").appendRow([new Date(), name, attending, guests, invitedAs]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, message: "RSVP & Wishes endpoint is running." });
}

// Returns the tab for a type, creating it with styled headers when missing or empty.
function getSheet_(key) {
  const cfg = SHEETS[key];
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(cfg.name);
  if (!sheet) sheet = ss.insertSheet(cfg.name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, cfg.headers.length).setValues([cfg.headers])
      .setFontWeight("bold").setBackground("#8f1426").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.getRange("A:A").setNumberFormat("dd MMM yyyy, hh:mm a");
    cfg.widths.forEach(function (w, i) { sheet.setColumnWidth(i + 1, w); });
    if (key === "wish") sheet.getRange("C:C").setWrap(true);
  }
  return sheet;
}

// Trims, limits length and stops text being read as a formula (=, +, -, @).
function clean_(value, max) {
  const s = String(value == null ? "" : value).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
