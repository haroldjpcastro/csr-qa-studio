/**
 * CSR QA Studio — Google Apps Script Web App & Optional Drive Sync Plumbing
 *
 * By default, the web app runs 100% local-first via browser localStorage.
 * The doPost() and syncEvaluationToDrive() hooks below provide ready-to-wire
 * plumbing if you later enable shared Google Drive / Sheets sync.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('CSR QA Studio — Call & Ticket Quality Scorecard')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Optional webhook endpoint for team sync (configure URL in Cloud Sync modal).
 * Stores incoming evaluation JSONs in a dedicated Google Drive folder when enabled.
 */
function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (body.action === 'save_evaluation' && body.payload) {
      var result = syncEvaluationToDrive(body.payload);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, fileId: result.fileId }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: 'Unknown action' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Plumbing helper: saves an evaluation JSON snapshot to Google Drive.
 * Requires DriveApp scope if enabled in appsscript.json.
 */
function syncEvaluationToDrive(payload) {
  var folderName = 'CSR_QA_Studio_Evaluations';
  var folders = DriveApp.getFoldersByName(folderName);
  var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);
  var safeRef = String((payload.meta && payload.meta.orderRef) || payload.id || 'review')
    .replace(/[^a-z0-9-_]/gi, '_');
  var fileName = 'qa-' + safeRef + '-' + new Date().toISOString().slice(0, 10) + '.json';
  var file = folder.createFile(fileName, JSON.stringify(payload, null, 2), MimeType.PLAIN_TEXT);
  return { fileId: file.getId(), url: file.getUrl() };
}
