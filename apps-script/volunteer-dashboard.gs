// Formats the applications Sheet and adds a Dashboard tab that updates itself.
// Lives in the same Apps Script project as volunteer-applications.gs and uses
// its SHEET_ID, HEADERS, TAB_NAME and getTab.
//
// Run setupDashboard() from the editor. It is safe to run again, and it never
// changes an application. The web app does not need a new deployment.

const DASHBOARD_NAME = "Dashboard";
const DASHBOARD_TITLE = "Volunteer applications";
// "New" is what volunteer-applications.gs gives each application.
const STATUSES = [
  { name: "New", background: "#fbe3cf", text: "#8a4b12" },
  { name: "In review", background: "#fdf3c7", text: "#705300" },
  { name: "Contacted", background: "#dbe8fb", text: "#1f4b8f" },
  { name: "Accepted", background: "#d8f3e0", text: "#17653a" },
  { name: "Declined", background: "#e9e6e4", text: "#5b524c" },
];
const COLORS = {
  brown: "#583411",
  orange: "#d9883b",
  maroon: "#5c3535",
  cream: "#fdf4ee",
  line: "#e8ddd5",
  text: "#4a4a4a",
  white: "#ffffff",
};
const HEADING_FONT = "IBM Plex Mono";
const BODY_FONT = "Inter";

function setupDashboard() {
  const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
  const applications = getTab(spreadsheet);
  checkHeadings(applications);
  // Check this first, so a clash stops the script before it changes anything.
  const dashboard = getDashboard(spreadsheet);
  formatApplications(applications);
  buildDashboard(dashboard, applications);
  spreadsheet.setActiveSheet(dashboard);
  spreadsheet.moveActiveSheet(1);
  console.log("Done: " + spreadsheet.getUrl());
}

// The formulas read columns by position, so stop if someone has moved one.
function checkHeadings(tab) {
  const found = tab.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  HEADERS.forEach((heading, index) => {
    if (found[index] !== heading) {
      throw new Error(
        `Column ${index + 1} of "${TAB_NAME}" should be "${heading}" but is "${found[index]}". Nothing was changed.`,
      );
    }
  });
}

function getDashboard(spreadsheet) {
  const existing = spreadsheet.getSheetByName(DASHBOARD_NAME);
  if (!existing) return spreadsheet.insertSheet(DASHBOARD_NAME, 0);
  const ours = existing.getRange("B2").getValue() === DASHBOARD_TITLE;
  // An empty tab is left behind if an earlier run stopped halfway.
  if (!ours && existing.getLastRow() > 0) {
    throw new Error(
      `There is already a "${DASHBOARD_NAME}" tab that this script did not make. Rename it, then run this again. Nothing was changed.`,
    );
  }
  return existing;
}

/** The letter of a column in the applications tab, such as "E" for Role. */
function columnLetter(heading) {
  return String.fromCharCode(65 + HEADERS.indexOf(heading));
}

function formatApplications(tab) {
  const rows = tab.getMaxRows();
  const column = (heading) =>
    tab.getRange(2, HEADERS.indexOf(heading) + 1, rows - 1, 1);

  tab.setFrozenRows(1);
  tab.setFrozenColumns(2);
  tab.setTabColor(COLORS.orange);
  tab
    .getRange(1, 1, rows, HEADERS.length)
    .setFontFamily(BODY_FONT)
    .setFontSize(10)
    .setFontColor(COLORS.text)
    .setVerticalAlignment("top")
    .setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);
  if (tab.getBandings().length === 0) {
    tab
      .getRange(1, 1, rows, HEADERS.length)
      .applyRowBanding()
      .setHeaderRowColor(COLORS.brown)
      .setFirstRowColor(COLORS.white)
      .setSecondRowColor(COLORS.cream);
  }
  tab
    .getRange(1, 1, 1, HEADERS.length)
    .setBackground(COLORS.brown)
    .setFontFamily(HEADING_FONT)
    .setFontColor(COLORS.white)
    .setFontWeight("bold")
    .setVerticalAlignment("middle");
  tab.setRowHeight(1, 40);

  const widths = {
    Received: 150,
    "Full name": 170,
    Email: 220,
    Country: 120,
    Role: 190,
    "Hours per week": 120,
    Experience: 420,
    Link: 240,
    Discord: 130,
    "18 or older": 90,
    "Agreed to storage": 110,
    "Application ID": 110,
    Status: 120,
    Owner: 130,
    "Last contacted": 130,
    Notes: 300,
  };
  HEADERS.forEach((heading, index) => {
    if (widths[heading]) tab.setColumnWidth(index + 1, widths[heading]);
  });

  column("Received").setNumberFormat("d mmm yyyy, h:mm am/pm");
  column("Last contacted")
    .setNumberFormat("d mmm yyyy")
    .setDataValidation(
      SpreadsheetApp.newDataValidation()
        .requireDate()
        .setAllowInvalid(true)
        .build(),
    );
  column("Full name").setFontWeight("bold").setFontColor(COLORS.brown);
  column("Application ID").setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);

  // Other statuses stay allowed, so nothing already typed is rejected.
  const status = column("Status");
  status.setHorizontalAlignment("center").setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(
        STATUSES.map(({ name }) => name),
        true,
      )
      .setAllowInvalid(true)
      .build(),
  );
  const statusColumn = status.getColumn();
  const otherRules = tab
    .getConditionalFormatRules()
    .filter((rule) =>
      rule.getRanges().every((range) => range.getColumn() !== statusColumn),
    );
  tab.setConditionalFormatRules([...otherRules, ...statusRules(status)]);

  if (!tab.getFilter()) {
    tab.getRange(1, 1, rows, HEADERS.length).createFilter();
  }
}

function statusRules(range) {
  return STATUSES.map(({ name, background, text }) =>
    SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo(name)
      .setBackground(background)
      .setFontColor(text)
      .setRanges([range])
      .build(),
  );
}

/** Every formula on the dashboard, by cell. */
function dashboardFormulas(applicationsId) {
  const tab = `'${TAB_NAME}'!`;
  const col = (heading) => {
    const letter = columnLetter(heading);
    return `${tab}${letter}2:${letter}`;
  };
  const [received, name, country, role, hours, status] = [
    "Received",
    "Full name",
    "Country",
    "Role",
    "Hours per week",
    "Status",
  ].map(columnLetter);
  const waiting = (columns) =>
    `QUERY(${tab}A2:${status},"select ${columns} where ${status} = 'New' order by ${received} limit 10",0)`;
  // The 0 gives the charts a number to draw before anyone has applied.
  const top = (heading, letter, limit) =>
    `=IFERROR(QUERY(${col(heading)},"select ${letter}, count(${letter}) where ${letter} <> '' group by ${letter} order by count(${letter}) desc limit ${limit} label count(${letter}) ''",0),HSTACK("No applications yet",0))`;

  const formulas = {
    B6: `=COUNTA(${col("Full name")})`,
    C6: `=COUNTIF(${col("Status")},"New")`,
    E6: `=COUNTIF(${col("Received")},">="&(TODAY()-6))`,
    F6: `=COUNTIF(${col("Status")},"Accepted")`,
    F8: `=HYPERLINK("#gid=${applicationsId}","See all applications")`,
    B10: `=IFERROR(${waiting(`${name}, ${role}`)},"Nobody is waiting for a reply.")`,
    E10: `=IFERROR(ARRAYFORMULA(LET(list,${waiting(`${country}, ${received}`)},HSTACK(INDEX(list,,1),TODAY()-INT(INDEX(list,,2))))),"")`,
    B24: top("Role", role, 10),
    B50: top("Country", country, 10),
    E58: top("Hours per week", hours, 3),
  };
  for (let row = 38; row < 46; row++) {
    formulas[`B${row}`] = `=TODAY()-WEEKDAY(TODAY(),3)-${7 * (45 - row)}`;
    formulas[`C${row}`] =
      `=COUNTIFS(${col("Received")},">="&B${row},${col("Received")},"<"&(B${row}+7))`;
  }
  STATUSES.forEach(({ name: label }, index) => {
    formulas[`F${50 + index}`] = `=COUNTIF(${col("Status")},"${label}")`;
  });
  return formulas;
}

function buildDashboard(tab, applications) {
  for (const chart of tab.getCharts()) tab.removeChart(chart);
  for (const protection of tab.getProtections(
    SpreadsheetApp.ProtectionType.SHEET,
  )) {
    protection.remove();
  }
  tab.getRange(1, 1, tab.getMaxRows(), tab.getMaxColumns()).breakApart();
  tab.clear();
  tab.clearConditionalFormatRules();

  if (tab.getMaxColumns() > 7) tab.deleteColumns(8, tab.getMaxColumns() - 7);
  if (tab.getMaxRows() > 62) tab.deleteRows(63, tab.getMaxRows() - 62);
  tab.setHiddenGridlines(true);
  tab.setTabColor(COLORS.brown);
  [28, 230, 230, 28, 230, 230, 28].forEach((width, index) =>
    tab.setColumnWidth(index + 1, width),
  );
  tab
    .getRange(1, 1, tab.getMaxRows(), 7)
    .setBackground(COLORS.white)
    .setFontFamily(BODY_FONT)
    .setFontSize(10)
    .setFontColor(COLORS.text)
    .setVerticalAlignment("middle");

  // Title
  tab.getRange("A1:G3").setBackground(COLORS.brown).setFontColor(COLORS.white);
  tab
    .getRange("B2")
    .setValue(DASHBOARD_TITLE)
    .setFontFamily(HEADING_FONT)
    .setFontSize(22)
    .setFontWeight("bold");
  tab
    .getRange("B3")
    .setValue("OSSAfrica. This page updates itself; edit the applications tab.");
  tab.setRowHeight(1, 14).setRowHeight(2, 44).setRowHeight(3, 34);

  // Totals
  const cards = {
    B: "All applications",
    C: "Waiting for a reply",
    E: "Last 7 days",
    F: "Accepted",
  };
  tab.setRowHeight(5, 32).setRowHeight(6, 58);
  for (const [letter, label] of Object.entries(cards)) {
    const main = letter === "C";
    tab
      .getRange(`${letter}5:${letter}6`)
      .setBackground(main ? COLORS.maroon : COLORS.cream)
      .setFontColor(main ? COLORS.white : COLORS.brown)
      .setHorizontalAlignment("center")
      .setBorder(
        true, true, true, true, false, false,
        COLORS.white, SpreadsheetApp.BorderStyle.SOLID_THICK,
      );
    tab.getRange(`${letter}5`).setValue(label).setFontWeight("bold");
    tab
      .getRange(`${letter}6`)
      .setNumberFormat("0")
      .setFontFamily(HEADING_FONT)
      .setFontSize(28)
      .setFontWeight("bold");
  }

  // Tables
  section(tab, 8, "Waiting for a reply", "B:F");
  header(tab, "B9:C9", ["Name", "Role"]);
  header(tab, "E9:F9", ["Country", "Waiting"]);
  lines(tab, "B10:C19");
  lines(tab, "E10:F19");
  tab.getRange("F10:F19").setNumberFormat('[=0]"Today";[=1]0" day";0" days"');
  tab
    .getRange("F8")
    .setHorizontalAlignment("right")
    .setFontColor(COLORS.brown);

  section(tab, 22, "Most wanted roles", "B:F");
  header(tab, "B23:C23", ["Role", "Applications"]);
  lines(tab, "B24:C33");

  section(tab, 36, "Applications by week", "B:F");
  header(tab, "B37:C37", ["Week starting", "Applications"]);
  lines(tab, "B38:C45");
  tab.getRange("B38:B45").setNumberFormat("d mmm");

  section(tab, 48, "Countries", "B:C");
  header(tab, "B49:C49", ["Country", "Applications"]);
  lines(tab, "B50:C59");

  section(tab, 48, "Progress", "E:F");
  header(tab, "E49:F49", ["Status", "Applications"]);
  lines(tab, "E50:F54");
  tab.getRange("E50:E54").setValues(STATUSES.map(({ name }) => [name]));
  section(tab, 56, "Time they can give", "E:F");
  header(tab, "E57:F57", ["Hours per week", "Applications"]);
  lines(tab, "E58:F60");

  for (const range of ["C24:C33", "C38:C45", "C50:C59", "F10:F19", "F50:F54", "F58:F60"]) {
    tab.getRange(range).setHorizontalAlignment("right");
  }
  tab.getRange("B38:B45").setHorizontalAlignment("left");

  const formulas = dashboardFormulas(applications.getSheetId());
  for (const [cell, formula] of Object.entries(formulas)) {
    tab.getRange(cell).setFormula(formula);
  }

  tab.setConditionalFormatRules([
    // A week is a long time to wait for an answer.
    SpreadsheetApp.newConditionalFormatRule()
      .whenNumberGreaterThan(7)
      .setFontColor("#b3261e")
      .setBold(true)
      .setRanges([tab.getRange("F10:F19")])
      .build(),
    ...statusRules(tab.getRange("E50:E54")),
  ]);

  addChart(tab, Charts.ChartType.BAR, "B24:C33", 23);
  addChart(tab, Charts.ChartType.COLUMN, "B38:C45", 37);

  // Warns before an edit, so nobody breaks a formula by accident.
  tab.protect().setDescription("Made by setupDashboard").setWarningOnly(true);
}

function section(tab, row, title, columns) {
  const [first, last] = columns.split(":");
  tab.setRowHeight(row, 38);
  tab
    .getRange(`${first}${row}:${last}${row}`)
    .setBorder(
      false, false, true, false, false, false,
      COLORS.brown, SpreadsheetApp.BorderStyle.SOLID_MEDIUM,
    );
  tab
    .getRange(`${first}${row}`)
    .setValue(title)
    .setFontFamily(HEADING_FONT)
    .setFontSize(14)
    .setFontWeight("bold")
    .setFontColor(COLORS.brown);
}

function header(tab, range, labels) {
  tab
    .getRange(range)
    .setValues([labels])
    .setFontWeight("bold")
    .setBackground(COLORS.cream)
    .setFontColor(COLORS.brown)
    .setHorizontalAlignments([
      ["left", ["Applications", "Waiting"].includes(labels[1]) ? "right" : "left"],
    ]);
}

function lines(tab, range) {
  tab
    .getRange(range)
    .setBorder(
      null, null, true, null, null, true,
      COLORS.line, SpreadsheetApp.BorderStyle.SOLID,
    );
}

function addChart(tab, type, range, row) {
  tab.insertChart(
    tab
      .newChart()
      .setChartType(type)
      .addRange(tab.getRange(range))
      .setNumHeaders(0)
      .setPosition(row, 5, 0, 4)
      .setOption("width", 460)
      .setOption("height", 220)
      .setOption("colors", [COLORS.orange])
      .setOption("legend", { position: "none" })
      .setOption("backgroundColor", COLORS.white)
      // Count from 0, in whole people.
      .setOption(type === Charts.ChartType.BAR ? "hAxis" : "vAxis", {
        format: "0",
        minValue: 0,
        viewWindow: { min: 0 },
      })
      .build(),
  );
}
