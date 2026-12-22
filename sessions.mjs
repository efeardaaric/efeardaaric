// Run: node sessions.mjs 2026-12-16
// Rebuild the README banner: node sessions.mjs 2026-12-16 --svg > preview.svg
// Regular cash equity hours only. No holiday, half-day or auction calendar.
// https://www.jpx.co.jp/english/equities/trading/domestic/01.html
// https://www.borsaistanbul.com/duyuru/11640/pay-piyasasi-seansinda-gun-ortasi-tek-fiyat-bolumu-hk-201956-sayili-duyuru
// https://www.londonstockexchange.com/en/resources/faqs/personal-investing
// https://www.nyse.com/trade/hours-calendars
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const exchanges = [
  ['Tokyo',    'Asia/Tokyo',       [[9, 11.5], [12.5, 15.5]]],
  ['Istanbul', 'Europe/Istanbul',  [[10, 18]]],
  ['London',   'Europe/London',    [[8, 16.5]]],
  ['New York', 'America/New_York', [[9.5, 16]]]
];

export function sessions(date) {
  const noon = new Date(date + 'T12:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(+noon) ||
      noon.toISOString().slice(0,10) !== date) throw new Error('Use a valid date in YYYY-MM-DD format.');
  if ([0,6].includes(noon.getUTCDay())) return [];
  return exchanges.map(([city, timeZone, hours]) => {
    // Weekday hours in these four cities use the offset at 12 UTC.
    const local = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', hourCycle: 'h23', timeZone
    }).format(noon);
    const offset = Number(local) - 12;
    return { city, utc: hours.map(pair => pair.map(hour => hour - offset)) };
  });
}

const fmt = h => String(Math.floor(h)).padStart(2,'0') + (h % 1 ? ':30' : ':00');
const label = row => row.utc.map(pair => pair.map(fmt).join('–')).join(' / ');

function banner(date, rows) {
  // The embedded print keeps the SVG portable, including on GitHub's image proxy.
  const art = readFileSync(new URL('./assets/globes.jpg', import.meta.url)).toString('base64');
  const gold = '#ffcb70', ice = '#90e5da', white = '#f6f4ee', grey = '#a6b8bc';
  const left = 192, scale = 19, step = 40;
  const text = (x,y,size,fill,body,style='') =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${style}>${body}</text>`;
  const day = new Date(date + 'T12:00Z').toLocaleDateString('en-GB',
    {timeZone:'UTC',day:'2-digit',month:'short',year:'numeric'}).toUpperCase();
  const ticks = [0,4,8,12,16,20,24].map(h=>{
    const x = left + h*scale;
    return `<path d="M${x} 299v157" stroke="#354248" stroke-dasharray="3 5"/>`+
      text(x,285,18,grey,String(h).padStart(2,'0'),'text-anchor="middle"');
  }).join('\n');
  const bars = rows.map(({city,utc},i)=>{
    const y = 317 + i*step;
    const fill = i===1 ? gold : ice;
    return text(54,y+7,21,white,city,'class="line"')+
      `<rect x="${left}" y="${y-7}" width="456" height="14" rx="3" fill="#1d2a30"/>`+
      utc.map(([a,b])=>`<rect x="${left+a*scale}" y="${y-7}" width="${(b-a)*scale}" height="14" rx="3" fill="${fill}"/>`).join('');
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1280" height="504" viewBox="0 0 1280 504" role="img">
<title>Efe Arda Arıç — Equity sessions in UTC, ${day}</title>
<desc>${rows.map(r=>r.city+' '+label(r)).join('. ')}. Illustrative time sweep, not a live clock.</desc>
<defs>
  <linearGradient id="blend"><stop offset="0.49" stop-color="#0d1419"/><stop offset=".68" stop-color="#0d1419" stop-opacity="0"/></linearGradient>
  <radialGradient id="shade" cx=".78" cy=".45" r=".48"><stop offset=".38" stop-opacity="0"/><stop offset="1" stop-color="#0d1419" stop-opacity=".8"/></radialGradient>
  <clipPath id="frame"><rect width="1280" height="504" rx="20"/></clipPath>
  <style>
  text {font-family: 'SFMono-Regular',Consolas,'Liberation Mono',monospace}
  .title {font-family: 'Helvetica Neue',Arial,sans-serif; font-weight:700;letter-spacing:-2.5px}
  .line {font-family: 'Helvetica Neue',Arial,sans-serif}
  @media (prefers-reduced-motion:no-preference) {
    .cursor {animation:sweep 16s linear infinite}
    .pulse {animation:pulse 3s ease-out infinite;transform-box:fill-box;transform-origin:center}
    .route {animation:travel 7s linear infinite}
  }
  @keyframes sweep {0%{transform:translateX(-285px);opacity:0}4%,96%{opacity:1}100%{transform:translateX(171px);opacity:0}}
  @keyframes pulse {0%{transform:scale(.65);opacity:.95}100%{transform:scale(2);opacity:0}}
  @keyframes travel {to{stroke-dashoffset:-210}}
  </style>
</defs>
<g clip-path="url(#frame)">
<rect width="1280" height="504" fill="#0d1419"/>
<image x="558" y="-125" width="896" height="896" xlink:href="data:image/jpeg;base64,${art}"/>
<rect width="1280" height="504" fill="url(#shade)"/>
<rect width="1280" height="504" fill="url(#blend)"/>
<g transform="translate(0 21)" fill="none" stroke="${gold}">
  <path d="M805 238 Q873 75 1003 206 Q1035 179 1065 241 Q1142 118 1202 223" opacity=".55" stroke-width="1.6"/>
  <path class="route" d="M805 238 Q873 75 1003 206 Q1035 179 1065 241 Q1142 118 1202 223" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="4 101"/>
  ${[[805,238],[1003,206],[1065,241],[1202,223]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle class="pulse" r="9" stroke-width="1.5"/><circle r="5" fill="${gold}" stroke="#17191a" stroke-width="2"/></g>`).join('')}
</g>
${text(52,62,22,ice,'&gt;_  efeardaaric','letter-spacing="1.2"')}
${text(49,145,76,white,'Efe Arda Arıç','class="title"')}
${text(54,191,29,'#c4d0d3','Software development  /  Financial data','class="line"')}
<path d="M54 223H660" stroke="#38464b"/>
${text(54,256,18,gold,'EQUITY SESSIONS   /   UTC','letter-spacing="1.6"')}
${text(658,256,17,grey,day,'text-anchor="end" letter-spacing="1"')}
${ticks}
${bars}
<g class="cursor" fill="#fff"><path d="M477 299V454" stroke="#fff" stroke-width="2"/><path d="M470 294h14l-7 9Z"/></g>
</g>
</svg>`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const date = args.find(arg=>arg !== '--svg') || new Date().toISOString().slice(0,10);
  const rows = sessions(date);
  if (!rows.length) console.log('Weekend — no regular session.');
  else if (args.includes('--svg')) console.log(banner(date, rows));
  else {
    console.log(date, '· UTC · regular hours, excluding calendar adjustments');
    for (const r of rows) console.log(r.city.padEnd(10), label(r));
  }
}

