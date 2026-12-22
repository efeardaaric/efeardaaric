// Usage: node yields.mjs > assets/yields.svg
// FRED monthly averages in percent, Board of Governors of the Federal Reserve System.
// https://fred.stlouisfed.org/series/GS2  |  https://fred.stlouisfed.org/series/GS10
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const csv = readFileSync(new URL('./data/treasuries.csv', import.meta.url), 'utf8');
const rows = csv.trim().split('\n').slice(1).map((line, i) => {
  const [date, two, ten] = line.split(',');
  assert.equal(date, new Date(Date.UTC(2021, i, 1)).toISOString().slice(0, 7));
  const spread = Math.round(100 * (Number(ten) - Number(two)));
  assert.ok(Number.isFinite(spread));
  return {date, two, ten, spread};
});
assert.equal(rows.length, 60);
const count = rows.length;
const mint = '#89e4d4', gold = '#ffcb70', red = '#ff907c';
const white = '#eff4f3', grey = '#a3b6bf', base = '#0d1419';
const x = i => 90 + 14*i;
const y = rate => +(285 - rate * 36).toFixed(2);
const zero = 409;
const bp = spread => +(zero - spread * .47).toFixed(2);
const label = (x, y, text, size=20, color=grey, anchor='start', css='') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" ${css}>${text}</text>`;
const join = f => rows.map(f).join('\n');
const curve = (key, color) => {
  const d = rows.map((row,i) => (i?'L':'M')+x(i)+' '+y(row[key])).join(' ');
  return `<path d="${d}" stroke="${color}" stroke-width="4" stroke-linejoin="round" fill="none"/>`;
};
const tick = date => new Date(date+'-01T00:00Z').toLocaleDateString('en-GB',
  { month:'short', year:'numeric', timeZone:'UTC' }).toUpperCase();

function frame({date, two, ten, spread}, i) {
  const color = spread < 0 ? red : mint;
  const delta = (spread > 0 ? '+' : '') + spread;
  // Negative offsets keep one month visible at a time, including first paint.
  return `<g class="frame" opacity="${i === count-1 ? 1 : 0}" style="animation-delay:${((i-count+1)*.55).toFixed(2)}s">
    <rect x="${x(i)-7}" y="87" width="14" height="375" fill="#fff" opacity=".08"/>
    <path d="M${x(i)} 87V463" stroke="#d8e3e7" opacity=".75" stroke-width="1.6"/>
    <circle cx="${x(i)}" cy="${y(ten)}" r="6.5" fill="${mint}" stroke="${base}" stroke-width="2"/>
    <circle cx="${x(i)}" cy="${y(two)}" r="6.5" fill="${gold}" stroke="${base}" stroke-width="2"/>
    <rect x="${x(i)-5}" y="${Math.min(zero,bp(spread))}" width="10" height="${Math.abs(spread)*.47}" fill="${color}"/>
    ${label(1008,61,tick(date),26,white)}
    ${label(1008,160,ten+'%',44,mint)}
    ${label(1008,254,two+'%',44,gold)}
    ${label(1008,397,delta+' bp',40,color)}
    ${label(1008,444,spread<0?'INVERTED':spread>0?'POSITIVE':'FLAT',19,color,'start','letter-spacing="2"')}
  </g>`;
}
console.log(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 516" width="1280" height="516" role="img">
<title>U.S. Treasury yields and the 10-year minus 2-year spread, 2021–2025</title>
<desc>Monthly averages from FRED. The spread was negative from July 2022 to August 2024 and ended December 2025 at plus 64 basis points.</desc>
<style>
text {font-family:'SFMono-Regular',Consolas,'Liberation Mono',monospace}
.heading {font-family:'Helvetica Neue',Arial,sans-serif;font-weight:600}
@media (prefers-reduced-motion:no-preference) {
  .frame {animation:month ${count*.55}s steps(1,end) infinite}
}
@keyframes month {0%{opacity:1} ${100/count}%,100%{opacity:0}}
</style>
<rect width="1280" height="516" fill="${base}" rx="20"/>
${label(45,59,'U.S. Treasury yields',34,white,'start','class="heading"')}
${label(921,57,'MONTHLY  /  2021 – 2025',19,grey,'end','letter-spacing="1.5"')}
<path d="M966 40V474M1008 290H1230" stroke="#31424a" stroke-width="1.5"/>
${[0,1,2,3,4,5].map(t=>label(69,y(t)+7,t+'%',18,grey,'end')+`<path d="M83 ${y(t)}H923" stroke="#293940"/>`).join('\n')}
${[0,12,24,36,48].map(i=>`<path d="M${x(i)-7} 88V457" stroke="#33424b" stroke-dasharray="4 6"/>`+label(x(i)+77,487,2021+i/12,20,grey,'middle')).join('\n')}
${curve('ten',mint)}
${curve('two',gold)}
${label(87,326,'10Y − 2Y SPREAD   /   BASIS POINTS',17,grey,'start','letter-spacing="1"')}
${[100,0,-100].map(t=>label(69,bp(t)+6,(t>0?'+':'')+t,17,grey,'end')+`<path d="M83 ${bp(t)}H923" stroke="${t===0?'#71848f':'#26353e'}"/>`).join('\n')}
${join(({spread},i)=>`<rect x="${x(i)-5}" y="${Math.min(zero,bp(spread))}" width="10" height="${Math.abs(spread)*.47}" rx="1.5" fill="${spread<0?red:mint}" opacity=".76"/>`)}
${label(1008,111,'10-YEAR',19,mint)}
${label(1008,205,'2-YEAR',19,gold)}
${label(1008,344,'10Y − 2Y',19)}
${join(frame)}
</svg>`);
