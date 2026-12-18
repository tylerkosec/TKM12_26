/**
 * Tyler Kosec Media: the fit check inbox.
 * Every finished fit check on tylerkosec.com/fit becomes a row in this sheet.
 * You get an email when someone who fits heads to the calendar, and when
 * someone gives their email for the free guide.
 *
 * Set up once, about 3 minutes:
 *  1. Go to sheets.new and name the sheet "Fit check".
 *  2. Extensions > Apps Script. Delete what is there, paste this whole file, click Save.
 *  3. Deploy > New deployment > the gear > Web app.
 *     Execute as: Me.  Who has access: Anyone.  Click Deploy.
 *  4. Allow the permissions Google asks for (it is your own script).
 *  5. Copy the Web app URL. It goes in fit.html as HOOK.
 *
 * Not part of the website. This folder is left out when the site is deployed.
 */
const NOTIFY = 'tyler@tylerkosec.com';
const COLS = ['When', 'Kind', 'Fit', 'Reason', 'Sells', 'Revenue', 'Ads a month', 'Sales tracked',
              'Content today', 'Business', 'Website', 'Email', 'Note', 'Page'];
const KEYS = ['', 'kind', 'fit', 'reason', 'sells', 'revenue', 'ads', 'track',
              'content', 'business', 'website', 'email', 'note', 'page'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p['company-website']) return ok_();          // a bot filled in the hidden field
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(COLS);
    const row = KEYS.map((k, i) => (i === 0 ? new Date() : clean_(p[k])));
    sheet.appendRow(row);
    if (p.kind === 'book' || p.kind === 'guide') {
      const who = p.business || p.email || 'Someone';
      const subject = p.kind === 'book'
        ? 'Fit check: ' + who + ' is a fit and is picking a time'
        : 'Fit check: ' + who + ' took the free guide';
      MailApp.sendEmail(NOTIFY, subject, COLS.map((c, i) => c + ': ' + row[i]).join('\n'));
    }
  } finally {
    lock.releaseLock();
  }
  return ok_();
}

/* Keep it short, and never let text from the web run as a formula in the sheet. */
function clean_(v) {
  v = String(v || '').slice(0, 1000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function ok_() {
  return ContentService.createTextOutput('ok');
}
