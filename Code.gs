/**
 * Western Region Advisor Hub — Google Apps Script backend
 *
 * Does the hub's paperwork: checks the access code, saves form submissions and
 * uploaded files to Google Drive, logs each one in a Sheet, emails a notice,
 * and turns builder answers into Google Docs.
 *
 * Setup is in the README, step 5. Script Properties this file needs:
 *   ACCESS_CODE        the current access code
 *   UPLOADS_FOLDER_ID  Drive folder for submissions and files
 *   DOCS_FOLDER_ID     Drive folder for generated Google Docs
 *   LOG_SHEET_ID       Google Sheet that logs every submission
 *   NOTIFY_EMAIL       who gets an email for each submission
 * Optional, to stop Supabase pausing during quiet months (see installWeeklyPing):
 *   SUPABASE_URL, SUPABASE_ANON_KEY
 */

const props = PropertiesService.getScriptProperties();

// Form kinds that need the access code. Matches the gated items in src/content/site.js.
const GATED = ["advisor-report", "concern", "sop-establishment", "sop-reactivation", "sop-sponsorship", "make-doc"];

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    if (req.hp) return reply({ ok: true }); // a spam bot filled in the hidden field
    const codeOk = Boolean(req.code) && req.code === props.getProperty('ACCESS_CODE');
    if (req.kind === 'check-code') return reply({ ok: codeOk });
    if (GATED.indexOf(req.kind) !== -1 && !codeOk) {
      return reply({ ok: false, error: 'The access code is missing or out of date. Unlock the section again.' });
    }
    if (req.kind === 'make-doc') return reply(makeDoc(req));
    return reply(saveSubmission(req));
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'The region could not save this right now.' });
  }
}

// Opening the web app address in a browser shows this, which confirms the deployment works.
function doGet() {
  return reply({ ok: true, service: 'Western Region Advisor Hub' });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function subfolder(parent, name) {
  const found = parent.getFoldersByName(name);
  return found.hasNext() ? found.next() : parent.createFolder(name);
}

function saveSubmission(req) {
  const fields = req.fields || {};
  const kind = String(req.kind || 'submission').slice(0, 60);
  const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HHmm');
  const root = DriveApp.getFolderById(props.getProperty('UPLOADS_FOLDER_ID'));
  const folder = subfolder(root, kind).createFolder((stamp + ' ' + (fields.chapter || fields.name || '')).trim());

  // Keep a readable copy of the answers next to any files.
  const lines = Object.keys(fields).map(function (k) { return k + ': ' + JSON.stringify(fields[k]); });
  folder.createFile('answers.txt', (req.form || kind) + '\n\n' + lines.join('\n'));
  (req.files || []).forEach(function (f) {
    folder.createFile(Utilities.newBlob(Utilities.base64Decode(f.data), f.type, f.name));
  });

  SpreadsheetApp.openById(props.getProperty('LOG_SHEET_ID')).getSheets()[0].appendRow([
    new Date(), req.form || kind, fields.name || '', fields.chapter || '', fields.email || '',
    JSON.stringify(fields), folder.getUrl(), (req.files || []).length,
  ]);

  const notify = props.getProperty('NOTIFY_EMAIL');
  if (notify) {
    MailApp.sendEmail(notify, 'New hub submission: ' + (req.form || kind) + (fields.chapter ? ' (' + fields.chapter + ')' : ''),
      lines.join('\n') + '\n\nFiles and answers: ' + folder.getUrl());
  }
  return { ok: true };
}

function makeDoc(req) {
  const file = Drive.Files.create(
    { name: String(req.title || 'Hub document').slice(0, 200), mimeType: MimeType.GOOGLE_DOCS, parents: [props.getProperty('DOCS_FOLDER_ID')] },
    Utilities.newBlob(String(req.html || ''), MimeType.HTML)
  );
  if (req.email) {
    try {
      DriveApp.getFileById(file.id).addEditor(String(req.email).trim());
    } catch (err) {
      console.warn('Could not share with ' + req.email + ': ' + err);
    }
  }
  return { ok: true, url: 'https://docs.google.com/document/d/' + file.id + '/edit' };
}

/** Run once from the editor to read Supabase every Monday so a free project is never paused for inactivity. */
function installWeeklyPing() {
  ScriptApp.getProjectTriggers()
    .filter(function (t) { return t.getHandlerFunction() === 'pingSupabase'; })
    .forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('pingSupabase').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(6).create();
  pingSupabase();
}

function pingSupabase() {
  const url = props.getProperty('SUPABASE_URL');
  const key = props.getProperty('SUPABASE_ANON_KEY');
  if (!url || !key) return;
  const res = UrlFetchApp.fetch(url + '/rest/v1/site_content?select=key&limit=1', {
    headers: { apikey: key, Authorization: 'Bearer ' + key },
    muteHttpExceptions: true,
  });
  console.log('Supabase answered ' + res.getResponseCode());
}
