/**
 * CONTACT FORM → GOOGLE SHEET (Web App)
 * Copy this entire file into Apps Script as Code.gs
 *
 * SET SPREADSHEET_ID if doPost says getActiveSpreadsheet is null:
 *   From your sheet URL: https://docs.google.com/spreadsheets/d/PASTE_THIS_PART/edit
 */
var SPREADSHEET_ID = "1YtXk2vOTFaSxPluGDtF8aYc2eZEVBbu6Qjt4k-dMUHI";

var HEADERS = ["fullName", "phone", "email", "language"];

/** Browser preflight (only needed if calling this URL directly from the browser). */
function doOptions() {
  return jsonResponse_({ ok: true });
}

/** Health check — open the deployed /exec URL in a browser. */
function doGet() {
  return jsonResponse_({ ok: true, message: "Contact Web App is running." });
}

/** Receives POST from Next.js /api/contact (form fields or JSON). */
function doPost(e) {
  try {
    var data = parseRequestData_(e);
    if (!data) {
      return jsonResponse_({ ok: false, error: "Missing request body." });
    }

    var fullName = String(data.fullName || "").trim();
    var phone = String(data.phone || "").trim();
    var email = String(data.email || "").trim();
    var language = String(data.language || "").trim();

    if (!fullName || !phone || !email || !language) {
      return jsonResponse_({
        ok: false,
        error: "Missing required fields: fullName, phone, email, language",
        received: data,
      });
    }

    var sheet = getActiveSheet_();
    ensureHeaders_(sheet);
    sheet.appendRow([fullName, phone, email, language]);

    return jsonResponse_({ ok: true, message: "Row saved." });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

/**
 * Next.js sends: application/x-www-form-urlencoded
 *   fullName=...&phone=...&email=...&language=...
 * GAS puts these in e.parameter automatically.
 */
function parseRequestData_(e) {
  if (!e) return null;

  if (e.parameter && e.parameter.fullName) {
    return {
      fullName: e.parameter.fullName,
      phone: e.parameter.phone || "",
      email: e.parameter.email || "",
      language: e.parameter.language || "",
    };
  }

  if (e.postData && e.postData.contents) {
    var raw = e.postData.contents;
    var type = (e.postData.type || "").toLowerCase();

    if (type.indexOf("application/json") !== -1) {
      var json = JSON.parse(raw);
      return {
        fullName: json.fullName,
        phone: json.phone,
        email: json.email,
        language: json.language,
      };
    }

    if (raw.indexOf("fullName=") !== -1) {
      var params = parseUrlEncoded_(raw);
      return {
        fullName: params.fullName,
        phone: params.phone || "",
        email: params.email || "",
        language: params.language || "",
      };
    }
  }

  return null;
}

function parseUrlEncoded_(raw) {
  var params = {};
  raw.split("&").forEach(function (pair) {
    var idx = pair.indexOf("=");
    if (idx === -1) return;
    var key = decodeURIComponent(pair.substring(0, idx).replace(/\+/g, " "));
    var val = decodeURIComponent(pair.substring(idx + 1).replace(/\+/g, " "));
    params[key] = val;
  });
  return params;
}

function getActiveSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    var id =
      SPREADSHEET_ID ||
      PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
    if (id) ss = SpreadsheetApp.openById(id);
  }
  if (!ss) {
    throw new Error(
      "No spreadsheet. Open Extensions → Apps Script FROM your Sheet, or set SPREADSHEET_ID at the top of Code.gs.",
    );
  }
  return ss.getActiveSheet();
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0 || sheet.getRange(1, 1).getValue() === "") {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/** Run once from the Apps Script editor (Run menu) while the Sheet is open. */
function saveSpreadsheetId() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("Open this project from your Google Sheet first.");
  PropertiesService.getScriptProperties().setProperty("SPREADSHEET_ID", ss.getId());
  Logger.log("Saved SPREADSHEET_ID: " + ss.getId());
}
