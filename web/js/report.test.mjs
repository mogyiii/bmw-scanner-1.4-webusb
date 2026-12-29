/**
 * The unknown-module report, and taking the chassis number out of it.
 *
 * These are the two things in the app that had never been run for real. The sweep needs an
 * unfamiliar BMW carrying a module we have no tile for, so the issue button's first test was
 * otherwise going to be somebody's first attempt in a car park — and its one previous bug was
 * exactly of that kind: the whole log went into the query string, percent-encoding tripled it, the
 * URL exceeded what a browser will open, and the button did nothing at all. No error, no tab.
 *
 * Run:  node js/report.test.mjs
 */
import * as R from './report.js';
import { VERSION } from './version.js';
import { readFileSync } from 'node:fs';

let failures = 0;

function check(what, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${what}`);
  if (!ok) console.log(`        got  ${JSON.stringify(got)}\n        want ${JSON.stringify(want)}`);
}

const bytes = (s) => Uint8Array.from(s.trim().split(/\s+/), (b) => parseInt(b, 16));

/* -- the issue text ---------------------------------------------------------------------------- */
{
  const found = [
    { addr: 0x33, kwp: false, id: { part: '6911286', hw: '12' }, ident: bytes('A0 F6 91 12 86 12') },
    { addr: 0x6a, kwp: true, id: null, ident: bytes('B8 F1 6A 03 7F 1A 11') },
  ];
  const body = R.issueBody(found, null);

  check('issue: both modules reach the table, with their protocols',
    [body.includes('| `0x33` | DS2 |'), body.includes('| `0x6A` | KWP2000 |')], [true, true]);
  // A module that refused identification is the common case for an address nobody has a tile for.
  check('issue: a module without identification prints a dash, not "undefined"',
    [/undefined|\bnull\b|NaN/.test(body), body.includes('| — | — |')], [false, true]);
  check('issue: identity bytes survive as hex', body.includes('A0 F6 91 12 86 12'), true);
  check('issue: addresses are upper case and two digits',
    [body.includes('0x6A'), body.includes('0x6a')], [true, false]);
  check('issue: without a log, the paste reminder stands in for it',
    [body.includes('<details>'), body.includes('did not fit in the link')], [false, true]);
  /*
   * The reminder used to be an HTML comment, and GitHub renders a comment as nothing — so the one
   * instruction asking the reporter for more work was invisible in the posted issue. Issue #2 came
   * back without the trace. Nothing in the body may hide inside a comment again.
   */
  check('issue: nothing in the body is hidden inside an HTML comment',
    /<!--/.test(body), false);
  check('issue: it asks what is fitted to the car, which is what narrows an address',
    /Fitted to it/.test(body), true);
  check('issue: it says why one report alone cannot name a module',
    /never a name/.test(body), true);
  // Issue #2 was named from its part number after four failed attempts to find an address-to-name
  // table in the vendor binary. Nothing in the report had pointed at the column that held it.
  check('issue: it points the reporter at the part number, which is what named issue #2',
    /BMWTNR column is worth a look/.test(body), true);
  check('issue: with a log, it is fenced inside a collapsed block',
    R.issueBody(found, 'TRACE-HERE').includes('<details><summary>Raw traffic</summary>'), true);
  check('issue: the title names every address', R.issueTitle(found),
    'Unknown module: 0x33, 0x6A');
}

/* -- the prefilled link ------------------------------------------------------------------------- */
{
  const found = [
    { addr: 0x33, kwp: false, id: { part: '6911286', hw: '12' }, ident: bytes('A0 F6 91 12 86 12') },
  ];
  const url = R.issueUrl('owner/repo', found);

  check('link: it is a GitHub new-issue URL',
    url.startsWith('https://github.com/owner/repo/issues/new?title='), true);
  check('link: it is under the limit that broke it before', url.length < R.URL_LIMIT, true);
  // The real test of an encoded URL is whether a parser gets the original back out of it.
  check('link: title and body survive a round trip through the URL parser', (() => {
    const u = new URL(url);
    return u.searchParams.get('title') === R.issueTitle(found)
        && u.searchParams.get('body') === R.issueBody(found, null);
  })(), true);
  check('link: the markdown table is percent-encoded rather than breaking the query string',
    [url.includes('|'), url.includes('%7C')], [false, true]);

  // Enough modules to overflow even without the trace: it must degrade, not break.
  const many = Array.from({ length: 200 }, (_, i) => (
    { addr: i, kwp: false, id: { part: '1234567', hw: '01' }, ident: bytes('A0 11 22 33 44 55') }));
  const big = R.issueUrl('owner/repo', many);
  check('link: an overlong report drops the body instead of producing a dead link',
    [big.length < R.URL_LIMIT, big.includes('&body='), big.includes('title=')],
    [true, false, true]);
}

/* -- the chassis number ------------------------------------------------------------------------- */
/*
 * The trace lines below are lifted verbatim out of `log/teljesscan/Diagnosztikai napló.txt`. The
 * chassis number sits in them as ASCII bytes, and in the cluster's reply as packed decimal: the forms
 * a redaction is most likely to miss — and missing it would be worse than not offering the option, because the app would be
 * reporting a removal that did not happen.
 */
{
  const results = [
    { vin: 'AY31060KP04220' },   // the ABS, long form
    { vin: 'KP04220' },          // engine controller and cluster, short form
    { vin: '0000000' },          // the Valvetronic, which has none stored
    { vin: null },               // a module that was never asked
  ];
  check('vins: filler is excluded and real ones come longest first',
    R.vinsIn(results), ['AY31060KP04220', 'KP04220']);

  const log = [
    '0x0DE7   B8 12 F1 02 1A 90 D3 B8 F1 12 09 5A 90 4B 50 30 34 32 32 30 B7',
    '0x0DE7   B8 29 F1 02 1A 90 E8 B8 F1 29 10 5A 90 41 59 33 31 30 36 30 4B 50 30 34 32 32 30 B9',
    '0xC6E1   80 05 02 02 85 80 0A A0 02 4B 50 04 22 00 15',
    '      VIN AY31060KP04220',
    '      VIN KP04220',
    '0x1B   A0 30 30 30 30 30 30 30 11',
  ].join('\n');
  const clean = R.redactVins(log, R.vinsIn(results));

  check('redact: no chassis number survives, in text or in hex',
    /AY31060KP04220|KP04220|41 59 33 31|4B 50/.test(clean), false);
  check('redact: the hex is masked byte-for-byte, so the frame keeps its length',
    clean.split('\n')[0],
    '0x0DE7   B8 12 F1 02 1A 90 D3 B8 F1 12 09 5A 90 .. .. .. .. .. .. .. B7');
  check('redact: the cluster sends it as packed decimal, and that goes too',
    clean.split('\n')[2],
    '0xC6E1   80 05 02 02 85 80 0A A0 02 .. .. .. .. .. 15');
  check('redact: the packed form goes even when only the long number was decoded',
    R.redactVins('A0 02 4B 50 04 22 00 15', ['AY31060KP04220']), 'A0 02 .. .. .. .. .. 15');
  // Longest-first is what stops the short form surviving as a tail of the long one.
  check('redact: the long form does not leave its head behind',
    clean.includes('AY31060'), false);
  check('redact: the filler frame is left alone',
    clean.includes('A0 30 30 30 30 30 30 30 11'), true);
  check('redact: running it twice changes nothing further',
    R.redactVins(clean, R.vinsIn(results)), clean);
  check('redact: a report with no chassis number in it is untouched',
    R.redactVins('nothing here', R.vinsIn(results)), 'nothing here');
  check('redact: with no chassis numbers found, nothing is replaced',
    R.redactVins(log, R.vinsIn([{ vin: '0000000' }])), log);
}

/* -- what is left after a clear ----------------------------------------------------------------- */
{
  const none = { count: 0, entries: [] };
  check('left: a locked shadow store is locked, not NaN and not empty',
    R.faultsLeft({ faults: none, shadow: { locked: true } }), { count: 0, locked: true });
  check('left: both stores are added up when both answered',
    R.faultsLeft({ faults: { count: 2 }, shadow: { count: 1 } }), { count: 3, locked: false });
  check('left: a module with no shadow store counts its live faults',
    R.faultsLeft({ faults: { count: 1 }, shadow: null }), { count: 1, locked: false });
}

/* -- every reason has words --------------------------------------------------------------------- */
/*
 * `session.js` reports failures as keys into `i18n.js`, and `t` prints a key it does not know as it
 * stands. A missing translation would therefore reach the screen as `reason.nolink`.
 */
{
  const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
  const used = [...new Set((read('./session.js') + read('./demo.js') + read('./app.js'))
    .match(/'(?:reason|clear|log)\.[a-z]+'/g))];
  const strings = read('./i18n.js');
  check('reasons: every key in use is translated in all three languages',
    used.filter((k) => strings.split(`\n    ${k}:`).length !== 4), []);
  check('reasons: session.js holds no sentence of its own',
    /reason: ['`](?!(?:reason|clear)\.)/.test(read('./session.js')), false);
}

/* -- the version -------------------------------------------------------------------------------- */
/*
 * `sw.js` cannot import `version.js`: a classic service worker has no ES modules. So the number
 * lives in two files, and the failure mode of letting them drift is silent and nasty - the cache
 * keeps its old name, never invalidates, and every phone that has already visited keeps running
 * the old bundle. Nobody sees an error; the fix simply never arrives.
 */
{
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  const cached = (sw.match(/const CACHE = 'bmw-ds2-([^']+)'/) || [])[1];
  check('version: the service worker cache name matches version.js', cached, VERSION);
  check('version: it looks like a version number', /^\d+\.\d+$/.test(VERSION), true);
  check('version: the worker precaches version.js, or the footer lies when offline',
    sw.includes("'./js/version.js'"), true);
}

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
