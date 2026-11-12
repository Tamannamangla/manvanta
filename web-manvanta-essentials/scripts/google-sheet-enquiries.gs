/**
 * Manvanta Essentials — enquiry log for Google Sheets.
 *
 * Every enquiry sent from manvantaessentials.com is added to this spreadsheet:
 *   - "Enquiries"     one row per enquiry (customer details, products, status for follow-up)
 *   - "Product lines" one row per product asked for (easy to filter, sort and total)
 *
 * One-time setup (about 3 minutes):
 *   1. Open the Google Sheet → Extensions → Apps Script.
 *   2. Delete everything in Code.gs and paste this whole file. Click Save.
 *   3. In the function menu at the top choose "setup" and click Run. Allow the permissions.
 *   4. Click Deploy → New deployment → type "Web app".
 *        Execute as: Me    Who has access: Anyone
 *      Click Deploy and copy the "Web app URL" (ends in /exec). Send that URL to Rork.
 */

const ENQUIRY_SHEET = "Enquiries";
const LINES_SHEET = "Product lines";
const STATUSES = ["New", "Contacted", "Quoted", "Samples sent", "Order won", "Lost"];

const ENQUIRY_HEADERS = [
  "Enquiry ID",
  "Date & time",
  "Enquiry type",
  "Company",
  "Contact person",
  "Phone",
  "Email",
  "Delivery city",
  "Products & quantity",
  "Interested in",
  "Notes",
  "Attachments",
  "Sent from page",
  "Status",
  "Follow-up date",
  "Internal remarks",
];

const LINE_HEADERS = [
  "Enquiry ID",
  "Date & time",
  "Company",
  "Phone",
  "Delivery city",
  "Product family",
  "Product",
  "Quantity",
  "Unit",
  "Supplier (internal)",
];

const NAVY = "#384959";
const MIST = "#BDDDFC";

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  prepare_(ss, ENQUIRY_SHEET, ENQUIRY_HEADERS, [140, 150, 170, 200, 160, 140, 220, 130, 360, 220, 320, 200, 220, 130, 120, 260]);
  prepare_(ss, LINES_SHEET, LINE_HEADERS, [140, 150, 200, 140, 130, 200, 300, 100, 120, 200]);

  const sheet = ss.getSheetByName(ENQUIRY_SHEET);
  const statusCol = ENQUIRY_HEADERS.indexOf("Status") + 1;
  const followCol = ENQUIRY_HEADERS.indexOf("Follow-up date") + 1;
  sheet
    .getRange(2, statusCol, sheet.getMaxRows() - 1, 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  sheet
    .getRange(2, followCol, sheet.getMaxRows() - 1, 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireDate().build())
    .setNumberFormat("dd mmm yyyy");

  const statusRange = sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1);
  const rule = (text, bg) =>
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(text).setBackground(bg).setRanges([statusRange]).build();
  sheet.setConditionalFormatRules([
    rule("New", "#FFF4CC"),
    rule("Contacted", "#E3F0FF"),
    rule("Quoted", "#D6E8FB"),
    rule("Samples sent", "#E8E1FA"),
    rule("Order won", "#D9F2DF"),
    rule("Lost", "#F4D9D9"),
  ]);

  const first = ss.getSheets()[0];
  if (first.getName() !== ENQUIRY_SHEET && first.getLastRow() === 0) ss.deleteSheet(first);
  ss.setActiveSheet(sheet);
  ss.moveActiveSheet(1);
}

function prepare_(ss, name, headers, widths) {
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet
    .getRange(1, 1, 1, headers.length)
    .setFontWeight("bold")
    .setFontColor("#FFFFFF")
    .setBackground(NAVY)
    .setVerticalAlignment("middle")
    .setWrap(true);
  sheet.setRowHeight(1, 36);
  sheet.setFrozenRows(1);
  widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));
  sheet.getRange(2, 1, sheet.getMaxRows() - 1, headers.length).setVerticalAlignment("top").setWrap(true);
  sheet.getRange(2, 2, sheet.getMaxRows() - 1, 1).setNumberFormat("dd mmm yyyy, hh:mm");
  if (!sheet.getFilter()) sheet.getRange(1, 1, sheet.getMaxRows(), headers.length).createFilter();
  sheet.setTabColor(name === ENQUIRY_SHEET ? NAVY : MIST);
  return sheet;
}

/** Receives an enquiry from the website. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!d.phone && !d.email) return json_({ ok: false, error: "missing contact" });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(ENQUIRY_SHEET);
    if (!sheet) {
      setup();
      sheet = ss.getSheetByName(ENQUIRY_SHEET);
    }
    const now = new Date();
    const id = "ME-" + Utilities.formatDate(now, "Asia/Kolkata", "yyMMdd-HHmmss");
    const lines = Array.isArray(d.lines) ? d.lines : [];
    const productsText = lines
      .map((l) => `${l.product} — ${l.quantity || "?"} ${l.unit || ""}`.trim())
      .join("\n");

    const row = {
      "Enquiry ID": id,
      "Date & time": now,
      "Enquiry type": clean_(d.type),
      Company: clean_(d.company),
      "Contact person": clean_(d.name),
      Phone: clean_(d.phone),
      Email: clean_(d.email),
      "Delivery city": clean_(d.city),
      "Products & quantity": productsText,
      "Interested in": clean_(d.interests),
      Notes: clean_(d.notes),
      Attachments: clean_(d.attachments),
      "Sent from page": clean_(d.page),
      Status: "New",
      "Follow-up date": "",
      "Internal remarks": "",
    };
    sheet.appendRow(ENQUIRY_HEADERS.map((h) => row[h]));

    const lineSheet = ss.getSheetByName(LINES_SHEET);
    if (lineSheet && lines.length) {
      const rows = lines.map((l) => [
        id,
        now,
        row.Company,
        row.Phone,
        row["Delivery city"],
        clean_(l.family),
        clean_(l.product),
        Number(l.quantity) || clean_(l.quantity),
        clean_(l.unit),
        clean_(l.supplier),
      ]);
      lineSheet.getRange(lineSheet.getLastRow() + 1, 1, rows.length, LINE_HEADERS.length).setValues(rows);
    }
    return json_({ ok: true, id: id });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Opening the web app URL in a browser shows this — handy to check it is live. */
function doGet() {
  return json_({ ok: true, service: "Manvanta enquiry log" });
}

/** Stops spreadsheet formulas being injected through the form. */
function clean_(v) {
  const s = v == null ? "" : String(v).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
