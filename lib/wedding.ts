// All invitation content lives here: edit this file to customise the site.

export const wedding = {
  // partner1 is the groom and partner2 the bride, as signed on messages ("❤️ groom & bride")
  partner1: "Kesara",
  partner2: "Pramoda",
  monogram: ["K", "P"] as const,

  // Public address of the site, used for guest links and link previews.
  // Leave empty to use whatever domain the admin page is opened on.
  baseUrl: "",

  eventName: "Homecoming",
  dateShort: "12 . 01 . 27",
  dateLong: "12 January 2027",
  start: "2027-01-12T19:00:00+05:30",
  end: "2027-01-12T23:30:00+05:30",

  parents: [
    // Entries left empty are hidden on the site
    { label: "Parents of the bride", names: "" },
    { label: "Parents of the groom", names: "" },
  ],

  venue: {
    name: "Nethra Hotel",
    area: "Wilpotha",
    address: "Wilpotha, Sri Lanka",
    mapQuery: "PVPJ+HW Nethra wedding hall, Wilpotha",
    // Exact pin shared by the couple, opened by "Get directions"
    mapUrl: "https://maps.app.goo.gl/8igcRYnF82oCoQFX7",
  },

  // Written on the letter that rises out of the envelope
  letter:
    "Together with our families, we request the pleasure of your presence as we celebrate our homecoming. Please join us for an evening of blessings, dinner and celebration.",

  // Shown under the flip calendar
  dateDay: "Tuesday, 12 January 2027",
  dateNote: "from seven in the evening onwards",
  // Shown under the date on the opening screen
  timeText: "Tuesday · from 07:00 PM onwards",

  // Order of the day, shown as a timeline. Leave time empty for "to follow".
  events: [
    { time: "7:00", period: "PM", title: "Welcome", note: "Arrival and greetings at Nethra Hotel" },
    { time: "", period: "", title: "Homecoming", note: "Blessings for the newlyweds" },
    { time: "", period: "", title: "Celebration", note: "Dinner, music and laughter together" },
  ],

  // Add phone numbers like { label: "Kesara · 07X XXX XXXX", href: "tel:07XXXXXXXX", whatsapp: false }
  contacts: [] as { label: string; href: string; whatsapp: boolean }[],

  // Dress code section. Leave colors empty to show only the note; leave both empty to hide the section.
  dressCode: {
    title: "Evening attire",
    note: "Join us in your finest evening wear.",
    colors: [] as { name: string; hex: string }[],
  },

  // Questions & answers. Remove an entry to hide it.
  faq: [
    { q: "What time should I arrive?", a: "We welcome guests from 7:00 PM onwards." },
    { q: "Where is the venue?", a: "Nethra Hotel, Wilpotha. Use the Get directions button above to open it in Maps." },
    { q: "Can I bring someone with me?", a: "Please include everyone coming with you in the guest count when you reply." },
  ],

  maxGuests: 6,

  // Google Apps Script web app that saves RSVPs and wishes to the sheet (google-apps-script/Code.gs).
  // The RSVP_SCRIPT_URL environment variable overrides this.
  rsvpScriptUrl: "https://script.google.com/macros/s/AKfycbxNffcYD_G7un8Svwi7BZb6P9laSATsZaDWTbhaK7lH_qfR4l0JsV0RLJQMa8YvTQv1SQ/exec",
};

export const coupleNames = `${wedding.partner1} & ${wedding.partner2}`;

// Link-preview image for WhatsApp, Facebook, etc.
export const ogImage = { url: "/assets/og-homecoming.jpg", width: 1200, height: 1200, alt: `${coupleNames} · ${wedding.eventName}` };

export const mapsLink =
  wedding.venue.mapUrl;

export const mapsEmbed =
  "https://maps.google.com/maps?q=" + encodeURIComponent(wedding.venue.mapQuery) + "&z=14&output=embed";
