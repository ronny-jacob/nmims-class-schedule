function ensureSheet_(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    sh.setFrozenRows(1);
    return sh;
  }
  // Legacy sheets whose first row is data (not a header) get a header inserted
  var first = sh.getRange(1, 1).getValue();
  if (String(first) !== headers[0]) {
    sh.insertRowBefore(1);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    sh.setFrozenRows(1);
    return sh;
  }
  // Append any header columns added after the sheet was created
  var existing = sh.getRange(1, 1, 1, sh.getLastColumn() || 1).getValues()[0];
  var add = [];
  for (var i = 0; i < headers.length; i++) {
    if (existing.indexOf(headers[i]) === -1) add.push(headers[i]);
  }
  if (add.length) sh.getRange(1, (sh.getLastColumn() || 0) + 1, 1, add.length).setValues([add]);
  return sh;
}

function prepend_(sh, values) {
  // Insert newest rows at the top, just under the header
  sh.insertRowBefore(2);
  sh.getRange(2, 1, 1, values.length).setValues([values]);
}

function formatTs_(ts) {
  var d = ts ? new Date(ts) : new Date();
  if (isNaN(d.getTime())) d = new Date();
  var parts = {};
  new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit', month: '2-digit', year: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: true
  }).formatToParts(d).forEach(function(p) {
    if (p.type !== 'literal') parts[p.type] = p.value;
  });
  return parts.day + '/' + parts.month + '/' + parts.year +
    ' ' + parts.hour + ':' + parts.minute + ':' + parts.second + ' ' + parts.dayPeriod.toUpperCase();
}

function doGet(e) {
  var p = e.parameter;

  // Read-only: approved reviews for the wall of love (no logging)
  if (p.action === 'reviews') {
    return ContentService.createTextOutput(JSON.stringify(approvedReviews_()))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Read-only: congratulation counts for placed students (?action=cheers&k=key1|key2)
  if (p.action === 'cheers') {
    return ContentService.createTextOutput(JSON.stringify({ counts: cheerCounts_(String(p.k || '').split('|')) }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // One-time repair: fix rows written with shifted columns after the Device column was added
  if (p.repair === '1') {
    return ContentService.createTextOutput('repaired: ' + repairActivityLog_());
  }

  var sid = p.s || '';
  var did = p.d || '';
  var evt = p.evt || '';
  var name = p.name || '';
  var roll = p.roll || '';
  var extra = p.extra || '';
  var ts = formatTs_(p.ts);
  var ua = p.ua || '';
  var ref = p.ref || '';

  // Page open events
  if (evt === 'pageview' || name === '__page_view__') {
    logActivity_(sid, did, ts, 'pageview', name, roll, extra, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Button-click easter egg events
  if (evt === 'click' || name === '__do_not_click__') {
    logActivity_(sid, did, ts, 'click', name, roll, extra, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Name search events
  if (evt === 'search') {
    logActivity_(sid, did, ts, 'search', name, roll, extra, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // PWA install events
  if (evt === 'install' || evt === 'installed' || evt === 'install_dismissed' ||
      evt === 'install_guide' || evt === 'installed_open') {
    logActivity_(sid, did, ts, evt, name, roll, extra, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Suggestion box opened (may not lead to a submission)
  if (evt === 'suggest_open') {
    logSuggestion_(sid, ts, name, roll, '[opened]', ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Suggestion box closed/cancelled without submitting
  if (evt === 'suggest_cancel') {
    logSuggestion_(sid, ts, name, roll, '[opened, closed without submitting]', ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Suggestion box closed while blocked by the send cooldown
  if (evt === 'suggest_cancel_cooldown') {
    logSuggestion_(sid, ts, name, roll, '[closed during send cooldown]', ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Suggestion box submissions
  if (evt === 'suggest') {
    logSuggestion_(sid, ts, name, roll, extra, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Wall of love review submissions (shown only after you mark Approved = yes)
  if (evt === 'review') {
    logReview_(sid, did, ts, name, roll, extra, p.by || '');
    return ContentService.createTextOutput('ok');
  }

  // Love rating + chip-in card events
  if (evt.indexOf('love_') === 0) {
    logLove_(sid, did, ts, evt, extra, name, roll);
    return ContentService.createTextOutput('ok');
  }

  // Congrats card: a classmate congratulated placed students (extra = key1|key2, key = name@date)
  if (evt === 'cheer') {
    logCheer_(did, ts, extra, name, roll);
    return ContentService.createTextOutput('ok');
  }

  // Free Together: friend added / removed
  if (evt === 'free' || evt === 'free_remove') {
    logFreeTogether_(sid, did, ts, evt, extra, name, roll, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // End Term Exam Timetable events go to their own sheet
  if (evt === 'exam_open' || evt === 'exam_close' || evt === 'exam_tab' || evt === 'exam_blocked_noname') {
    logExam_(sid, did, ts, evt, extra, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Portal clicks: Attendance, FMS Portal, and NMIMS Student Portal
  if (evt === 'attendance_click' || evt === 'fms_click' || evt === 'student_portal_click') {
    logPortalClick_(sid, did, ts, evt, name, roll, extra, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Custom events (e.g. fac_week) keep their real type instead of collapsing into 'select'
  if (evt && evt !== 'select') {
    logActivity_(sid, did, ts, evt, name, roll, extra, ua, ref);
    return ContentService.createTextOutput('ok');
  }

  // Student selection / access logging
  logActivity_(sid, did, ts, 'select', name, roll, extra, ua, ref);
  return ContentService.createTextOutput('ok');
}

function logActivity_(sid, did, ts, evt, name, roll, extra, ua, ref) {
  var log = ensureSheet_('Activity Log', ['Session ID', 'Timestamp', 'Event', 'Name', 'Roll', 'Extra', 'User Agent', 'Referrer', 'Device']);
  prepend_(log, [sid, ts, evt, name, roll, extra, ua, ref, did]);
}

function logFreeTogether_(sid, did, ts, evt, you, friend, roll, ua, ref) {
  var sheet = ensureSheet_('Free Together', ['Session ID', 'Timestamp', 'Event', 'You', 'Friend', 'Roll', 'Device']);
  prepend_(sheet, [sid, ts, evt, you, friend, roll, did]);
}

function logExam_(sid, did, ts, evt, extra, ua, ref) {
  var student = '';
  var tab = '';
  var parts = String(extra || '').split(' :: ');
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].indexOf('tab:') === 0) {
      tab = parts[i].replace('tab:', '');
    } else if (parts[i] !== '') {
      student = parts[i];
    }
  }
  var sheet = ensureSheet_('Exam Timetable', ['Session ID', 'Timestamp', 'Event', 'Student', 'Tab', 'Device']);
  prepend_(sheet, [sid, ts, evt, student, tab, did]);
}

function logSuggestion_(sid, ts, name, roll, text, ua, ref) {
  var sheet = ensureSheet_('Suggestions', ['Session ID', 'Timestamp', 'Name', 'Roll', 'Suggestion', 'User Agent', 'Referrer']);
  prepend_(sheet, [sid, ts, name, roll, text, ua, ref]);
}

function logPortalClick_(sid, did, ts, evt, name, roll, extra, ua, ref) {
  var portalName = (evt === 'fms_click' ? 'FMS Portal' : (evt === 'student_portal_click' ? 'NMIMS Student Portal' : 'Attendance'));
  var sheet = ensureSheet_('Portal Clicks', ['Session ID', 'Timestamp', 'Portal', 'Source', 'Name', 'Roll', 'Device']);
  prepend_(sheet, [sid, ts, portalName, extra, name, roll, did]);
  logActivity_(sid, did, ts, evt, name, roll, extra, ua, ref);
}

var REVIEW_HEADERS = ['Timestamp', 'Review', 'Show as', 'Approved', 'Name', 'Roll', 'Device', 'Session ID'];

function logReview_(sid, did, ts, name, roll, text, by) {
  text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 160);
  if (!text) return;
  by = String(by || '').trim().slice(0, 40) || 'A classmate';
  var sheet = ensureSheet_('Reviews', REVIEW_HEADERS);
  prepend_(sheet, [ts, text, by, '', name, roll, did, sid]);
}

function approvedReviews_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Reviews');
  var out = { reviews: [] };
  if (!sh || sh.getLastRow() < 2) return out;
  var rows = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getValues();
  var h = rows[0];
  var iText = h.indexOf('Review'), iBy = h.indexOf('Show as'), iOk = h.indexOf('Approved');
  if (iText < 0 || iOk < 0) return out;
  for (var r = 1; r < rows.length && out.reviews.length < 40; r++) {
    var ok = rows[r][iOk];
    if (!(ok === true || /^(y|yes|ok|approved|true|1|\u2713|\u2714)$/i.test(String(ok).trim()))) continue;
    var text = String(rows[r][iText] || '').trim();
    if (text) out.reviews.push({ text: text.slice(0, 160), by: String(iBy >= 0 ? rows[r][iBy] : '').slice(0, 40) || 'A classmate' });
  }
  return out;
}

function logLove_(sid, did, ts, evt, extra, name, roll) {
  var sheet = ensureSheet_('Love', ['Session ID', 'Timestamp', 'Event', 'Detail', 'Name', 'Roll', 'Device']);
  prepend_(sheet, [sid, ts, evt, extra, name, roll, did]);
}

// Congratulations: one per device per placement. The sheet is private; only the counts are served.
var CHEER_HEADERS = ['Timestamp', 'Key', 'Device', 'Name', 'Roll'];

function cheerRows_() {
  var sh = ensureSheet_('Cheers', CHEER_HEADERS);
  if (sh.getLastRow() < 2) return { sh: sh, rows: [] };
  return { sh: sh, rows: sh.getRange(2, 2, sh.getLastRow() - 1, 2).getValues() };
}

function logCheer_(did, ts, extra, name, roll) {
  var keys = String(extra || '').split('|').map(function (k) { return k.trim().slice(0, 80); }).filter(Boolean).slice(0, 40);
  if (!keys.length || !did) return;
  var lock = LockService.getScriptLock();
  try { lock.waitLock(10000); } catch (err) { return; }
  try {
    var c = cheerRows_(), seen = {};
    for (var i = 0; i < c.rows.length; i++) seen[c.rows[i][0] + '\n' + c.rows[i][1]] = true;
    for (var j = 0; j < keys.length; j++) {
      if (seen[keys[j] + '\n' + did]) continue;
      seen[keys[j] + '\n' + did] = true;
      prepend_(c.sh, [ts, keys[j], did, name, roll]);
    }
    CacheService.getScriptCache().remove('cheers');
  } finally { lock.releaseLock(); }
}

function cheerCounts_(keys) {
  var cache = CacheService.getScriptCache(), all = null, hit = cache.get('cheers');
  if (hit) { try { all = JSON.parse(hit); } catch (err) {} }
  if (!all) {
    all = {};
    var rows = cheerRows_().rows;
    for (var i = 0; i < rows.length; i++) { var k = String(rows[i][0]); all[k] = (all[k] || 0) + 1; }
    try { cache.put('cheers', JSON.stringify(all), 60); } catch (err) {}
  }
  var out = {};
  for (var j = 0; j < keys.length; j++) if (keys[j]) out[keys[j]] = all[keys[j]] || 0;
  return out;
}

function doPost(e) {
  return doGet(e);
}

function repairActivityLog_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Activity Log');
  if (!sh) return 0;
  var lastRow = sh.getLastRow();
  if (lastRow < 2) return 0;
  var colCount = sh.getLastColumn();
  var range = sh.getRange(1, 1, lastRow, colCount);
  var rows = range.getValues();
  // Header layout: Session ID | Timestamp | Event | Name | Roll | Extra | User Agent | Referrer | Device
  // Misplaced rows (written with Device 2nd): [sid, did, ts, evt, name, roll, extra, ua, ref]
  // Correct layout:                                   [sid, ts, evt, name, roll, extra, ua, ref, did]
  var fixed = [rows[0]];
  var repaired = 0;
  for (var r = 1; r < rows.length; r++) {
    var row = rows[r];
    var hasTs = /^\d{2}\/\d{2}\/\d{2}/.test(String(row[1] || ''));
    var hasTs2 = /^\d{2}\/\d{2}\/\d{2}/.test(String(row[2] || ''));
    if (!hasTs && hasTs2) {
      fixed.push([
        row[0], row[2], row[3], row[4], row[5], row[6], row[7], row[8], row[1]
      ]);
      repaired++;
    } else {
      fixed.push(row);
    }
  }
  if (repaired) {
    sh.getRange(1, 1, fixed.length, fixed[0].length).setValues(fixed);
  }
  return repaired;
}

function doRepair(e) {
  return ContentService.createTextOutput('repaired: ' + repairActivityLog_());
}
