// Adds applications from ossafrica.org/volunteer/apply to a Google Sheet.
// Runs in Google Apps Script, not on the website. Before deploying, set
// SHEET_ID and run setup() once.

// The ID in the Sheet's URL. Fill it in in Apps Script, not in this repository.
const SHEET_ID = "";
const TAB_NAME = "Website applications";
const HEADERS = [
  "Received",
  "Full name",
  "Email",
  "Country",
  "Role",
  "Hours per week",
  "Experience",
  "Link",
  "Discord",
  "18 or older",
  "Agreed to storage",
  "Application ID",
  "Status",
  "Owner",
  "Last contacted",
  "Notes",
];
const ID_COLUMN = HEADERS.indexOf("Application ID") + 1;

// Makes the secret that the website must send. Copy it from Project Settings >
// Script properties to VOLUNTEER_SHEET_SECRET in Cloudflare.
function setup() {
  const properties = PropertiesService.getScriptProperties();
  if (!properties.getProperty("SECRET")) {
    properties.setProperty("SECRET", Utilities.getUuid() + Utilities.getUuid());
  }
  getTab(SpreadsheetApp.openById(SHEET_ID));
  console.log("Ready. The secret is in Project Settings > Script properties.");
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const { secret, application: a } = JSON.parse(e.postData.contents);
    const expected =
      PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!expected || secret !== expected) return reply({ ok: false });

    lock.waitLock(10000);
    const tab = getTab(SpreadsheetApp.openById(SHEET_ID));

    // A retry sends the same ID: report success without adding a second row.
    const alreadySaved = tab
      .getRange(1, ID_COLUMN, tab.getLastRow(), 1)
      .createTextFinder(a.id)
      .matchEntireCell(true)
      .findNext();
    if (alreadySaved) return reply({ ok: true });

    tab.appendRow([
      new Date(),
      ...[
        a.fullName,
        a.email,
        a.country,
        a.role,
        a.hours,
        a.experience,
        a.link,
        a.discord,
      ].map(asText),
      a.adult ? "Yes" : "No",
      a.consent ? "Yes" : "No",
      a.id,
      "New",
    ]);
    SpreadsheetApp.flush();
    return reply({ ok: true });
  } catch (error) {
    console.error(error);
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function getTab(spreadsheet) {
  const existing = spreadsheet.getSheetByName(TAB_NAME);
  if (existing) return existing;
  const tab = spreadsheet.insertSheet(TAB_NAME);
  tab.appendRow(HEADERS);
  tab.setFrozenRows(1);
  return tab;
}

// The leading apostrophe makes Sheets store the answer as plain text, so an
// applicant cannot run a formula in the Sheet or have "1-2" read as a date.
function asText(value) {
  return value ? "'" + value : "";
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
