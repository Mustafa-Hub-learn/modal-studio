// Generates every Modal Studio logo file from one set of outlines.
// Run: node brand/build-logos.mjs   (needs Chrome for the PNGs; set CHROME to override its path)
// The outlines were redrawn from Cris's final logo (Discord #website-changes, 17 Dec 2026).
import { writeFileSync, mkdirSync, readFileSync, rmSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const INK = '#121212', YELLOW = '#FFD21F', WHITE = '#FFFFFF';

/* ---- Outlines ----------------------------------------------------------- */
// Icon: 786 x 786 tile. PANEL is everything that is yellow; the M is what is left.
const R = 54;
const TILE = `M${R} 0H${786 - R}A${R} ${R} 0 0 1 786 ${R}V${786 - R}A${R} ${R} 0 0 1 ${786 - R} 786H${R}A${R} ${R} 0 0 1 0 ${786 - R}V${R}A${R} ${R} 0 0 1 ${R} 0Z`;
const PANEL = 'M90 90H146V640H640V90H696V696H90ZM337 90H449L393 417ZM260 245L337 640H260ZM526 245V640H449Z';

// Wordmark, in the source image's coordinates; moved to 0,0 by shift().
const RAW = [
  // M O D A L
  'M634.5 1264.5H712.7L735.8 1418L759 1264.5H837V1520.5H790V1336L758.8 1520.5H714.4L681.4 1336V1520.5H634.5Z',
  'M859 1335C859 1286 880 1262 924 1262C968 1262 989 1286 989 1335V1450C989 1499 968 1522.7 924 1522.7C880 1522.7 859 1499 859 1450ZM910.8 1325V1461C910.8 1471 915.5 1476.3 924 1476.3C932.5 1476.3 937.2 1471 937.2 1461V1325C937.2 1315 932.5 1309.7 924 1309.7C915.5 1309.7 910.8 1315 910.8 1325Z',
  'M1011 1264.5H1092C1118 1264.5 1140.2 1286 1140.2 1332V1453C1140.2 1499 1118 1520.5 1088 1520.5H1011ZM1062.7 1310V1476H1073C1083 1476 1088.1 1471 1088.1 1460V1326C1088.1 1315 1083 1310 1073 1310Z',
  'M1180.9 1264.5H1266.9L1294.3 1520.5H1244.4L1240.2 1478.2H1207.4L1203.4 1520.5H1153.4ZM1223.9 1302L1211 1437.5H1236.8Z',
  'M1310 1264.5H1362.4V1476H1417V1520.5H1310Z',
  // S T U D I O
  'M730.1 1596.5C728.5 1573 710 1558.4 682 1558.4C651 1558.4 634.5 1574 634.5 1598C634.5 1618 651 1627 678.2 1634.2C697 1639 706 1643 706 1653C706 1663.5 697 1669 684 1669C671 1669 658.5 1662 657.8 1650.3H631.8C632.5 1675 652 1690 682.5 1690C713 1690 733.8 1675 733.8 1651C733.8 1629 719 1618.6 688.6 1610.3C669 1605 662.8 1601 662.8 1592.5C662.8 1584.5 670 1579.5 682 1579.5C694.5 1579.5 701.5 1586.5 702.3 1596.5Z',
  'M764.8 1560.4H868.8V1583.1H831V1688H803V1583.1H764.8Z',
  'M908 1560.4H936V1641C936 1656 946 1667.7 961 1667.7C976 1667.7 986.4 1656 986.4 1641V1560.4H1014.2V1641C1014.2 1669 992 1690 961 1690C930 1690 908 1669 908 1641Z',
  'M1064 1560.4H1118C1153 1560.4 1175.4 1588.2 1175.4 1624.2C1175.4 1660.2 1153 1688 1118 1688H1064ZM1092 1583.2V1665.3H1115C1134 1665.3 1147 1647.2 1147 1624.2C1147 1601.2 1134 1583.2 1115 1583.2Z',
  'M1220 1560.4H1248V1688H1220Z',
  'M1354.4 1558.4C1391.4 1558.4 1416 1589.2 1416 1624.2C1416 1659.2 1391.4 1690 1354.4 1690C1317.4 1690 1292.8 1659.2 1292.8 1624.2C1292.8 1589.2 1317.4 1558.4 1354.4 1558.4ZM1354.4 1581.4C1335.4 1581.4 1321.7 1599.2 1321.7 1624.2C1321.7 1649.2 1335.4 1667.1 1354.4 1667.1C1373.4 1667.1 1387.1 1649.2 1387.1 1624.2C1387.1 1599.2 1373.4 1581.4 1354.4 1581.4Z',
];
const X0 = 631.8, Y0 = 1262, WM_W = 785.2, WM_H = 428;
const r1 = n => +n.toFixed(1);
// Every command used above is absolute M, L, H, V, C or Z.
const shift = d => d.replace(/([MLHVCZ])([^MLHVCZ]*)/g, (_, c, args) => {
  const n = (args.match(/-?[\d.]+/g) || []).map(Number);
  return c + n.map((v, i) => r1(v - (c === 'H' ? X0 : c === 'V' ? Y0 : i % 2 ? Y0 : X0))).join(' ');
});
const WORD = RAW.map(shift).join('');

/* ---- Pieces ------------------------------------------------------------- */
const p = (d, fill, extra = '') => `<path fill="${fill}" d="${d}"${extra}/>`;
const icon = {
  colour: p(TILE, INK) + p(PANEL, YELLOW),
  // On ink the black frame would disappear, so the panel grows to full size.
  dark: `<g transform="scale(${(786 / 606).toFixed(5)}) translate(-90 -90)">${p('M90 90H696V696H90Z', YELLOW)}${p('M146 90H337L393 417L449 90H640V640H526V245L449 640H337L260 245V640H146Z', INK)}</g>`,
  ink: p(TILE + PANEL, INK, ' fill-rule="evenodd"'),
  white: p(TILE + PANEL, WHITE, ' fill-rule="evenodd"'),
};
const text = { colour: INK, dark: WHITE, ink: INK, white: WHITE };
const svg = (w, h, body, title = 'Modal Studio') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r1(w)} ${r1(h)}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

const GAP_STACK = 107;             // tile to wordmark, as in the source
const K = 786 / WM_H, GAP_SIDE = 150; // side by side: wordmark matches tile height
const files = {};
for (const v of ['colour', 'dark', 'ink', 'white']) {
  const name = { colour: '', dark: '-on-dark', ink: '-mono-black', white: '-mono-white' }[v];
  files[`icon${name}`] = { w: 786, h: 786, body: icon[v] };
  files[`logo-stacked${name}`] = { w: 786, h: 786 + GAP_STACK + WM_H, body: icon[v] + `<g transform="translate(.4 ${786 + GAP_STACK})">${p(WORD, text[v])}</g>` };
  files[`logo-horizontal${name}`] = { w: 786 + GAP_SIDE + WM_W * K, h: 786, body: icon[v] + `<g transform="translate(${786 + GAP_SIDE}) scale(${K.toFixed(5)})">${p(WORD, text[v])}</g>` };
}
files['wordmark'] = { w: WM_W, h: WM_H, body: p(WORD, INK) };
files['wordmark-white'] = { w: WM_W, h: WM_H, body: p(WORD, WHITE) };

/* ---- Write SVGs --------------------------------------------------------- */
for (const d of ['svg', 'png', 'social', 'favicon']) { rmSync(join(ROOT, d), { recursive: true, force: true }); mkdirSync(join(ROOT, d)); }
for (const [n, f] of Object.entries(files)) writeFileSync(join(ROOT, 'svg', n + '.svg'), svg(f.w, f.h, f.body));
writeFileSync(join(ROOT, 'favicon/favicon.svg'), svg(786, 786, icon.colour));

/* ---- Render PNGs with headless Chrome ----------------------------------- */
const tmp = mkdtempSync(join(tmpdir(), 'modal-logos-'));
function png(out, w, h, body, vb, bg = 'transparent') {
  const html = join(tmp, 'p.html');
  // Chrome won't open very small windows, so the art sits top-left and is clipped by the window size.
  writeFileSync(html, `<!doctype html><style>html,body{margin:0;overflow:hidden;background:${bg}}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>`);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${join(tmp, 'profile')}`,
    '--force-device-scale-factor=1', '--default-background-color=00000000', `--window-size=${w},${h}`, `--screenshot=${join(ROOT, out)}`, pathToFileURL(html).href], { stdio: 'ignore' });
}
for (const [n, f] of Object.entries(files)) {
  const w = n.startsWith('logo-horizontal') ? 2400 : n.startsWith('logo-stacked') ? 1200 : 1024;
  png(`png/${n}.png`, w, Math.round(w * f.h / f.w), f.body, `0 0 ${r1(f.w)} ${r1(f.h)}`);
}
const place = (body, x, y, s) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})">${body}</g>`;
const centred = (f, W, H, width) => { const s = width / f.w; return place(f.body, (W - width) / 2, (H - f.h * s) / 2, s.toFixed(5)); };
// Avatar: ink to every edge, icon small enough to survive a circular crop.
png('social/avatar-1024.png', 1024, 1024, centred(files.icon, 1024, 1024, 860), '0 0 1024 1024', INK);
png('social/share-image-1200x630.png', 1200, 630, centred(files['logo-horizontal'], 1200, 630, 860), '0 0 1200 630', YELLOW);
png('social/linkedin-cover-1128x191.png', 1128, 191, centred(files['logo-horizontal'], 1128, 191, 330), '0 0 1128 191', YELLOW);
png('social/facebook-cover-1640x624.png', 1640, 624, centred(files['logo-horizontal'], 1640, 624, 900), '0 0 1640 624', YELLOW);
png('social/email-signature-600.png', 600, Math.round(600 * 786 / files['logo-horizontal'].w), files['logo-horizontal'].body, `0 0 ${r1(files['logo-horizontal'].w)} 786`);
png('favicon/apple-touch-icon.png', 180, 180, centred(files.icon, 180, 180, 180), '0 0 180 180', INK);
for (const s of [16, 32, 48, 192, 512]) png(`favicon/favicon-${s}.png`, s, s, icon.colour, '0 0 786 786');

// favicon.ico: the three small PNGs in one container
const imgs = [16, 32, 48].map(s => [s, readFileSync(join(ROOT, `favicon/favicon-${s}.png`))]);
const head = Buffer.alloc(6 + 16 * imgs.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
let off = head.length;
imgs.forEach(([s, b], i) => { const o = 6 + 16 * i; head[o] = s; head[o + 1] = s; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(b.length, o + 8); head.writeUInt32LE(off, o + 12); off += b.length; });
writeFileSync(join(ROOT, 'favicon/favicon.ico'), Buffer.concat([head, ...imgs.map(i => i[1])]));
try { rmSync(tmp, { recursive: true, force: true }); } catch {}

// Report real pixel sizes so a wrong render is obvious
for (const d of ['png', 'social', 'favicon']) for (const n of (await import('node:fs')).readdirSync(join(ROOT, d)).filter(n => n.endsWith('.png'))) {
  const b = readFileSync(join(ROOT, d, n)); console.log(`${d}/${n}`, b.readUInt32BE(16) + 'x' + b.readUInt32BE(20), b.length);
}
