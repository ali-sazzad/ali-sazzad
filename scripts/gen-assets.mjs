// Builds the README images in the style of sazzadali.dev. Run: node scripts/gen-assets.mjs
// Thumbnails in assets/work/ are the site's own project images, cropped from the top.
import fs from 'fs';

const out = 'assets/';
const BG = '#070813';
const ACCENT = '#7280f5';
const sans = `font-family="'Segoe UI',Helvetica,Arial,sans-serif"`;
const mono = `font-family="'JetBrains Mono',Consolas,monospace"`;
const esc = (s) => s.replace(/&(?!amp;)/g, '&amp;');
const b64 = (f) => fs.readFileSync(out + 'work/' + f).toString('base64');
const wrap = (t, n) => {
  const l = []; let c = '';
  for (const w of t.split(' ')) { if ((c + ' ' + w).trim().length > n) { l.push(c); c = w; } else c = (c + ' ' + w).trim(); }
  if (c) l.push(c); return l;
};
const svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const frame = (r = 20) => `<rect width="100%" height="100%" rx="${r}" fill="${BG}"/>`;

// Project card: browser frame with the site's own thumbnail, title, description and arrow.
function card({ id, w, h, frameH, thumb, title, desc }) {
  const tw = w - 2, th = frameH - 32;
  return svg(w, h, `${title}: ${desc}`, `<clipPath id="c"><rect width="${w}" height="${h}" rx="20"/></clipPath><clipPath id="f"><rect x="1" y="1" width="${tw}" height="${frameH - 2}" rx="16"/></clipPath>
<g clip-path="url(#c)"><rect width="${w}" height="${h}" fill="${BG}"/>
<g clip-path="url(#f)"><rect x="1" y="1" width="${tw}" height="32" fill="#141629"/>
<circle cx="22" cy="17" r="5" fill="#2a2d4a"/><circle cx="40" cy="17" r="5" fill="#2a2d4a"/><circle cx="58" cy="17" r="5" fill="#2a2d4a"/>
<image href="data:image/jpeg;base64,${b64(thumb)}" x="1" y="33" width="${tw}" height="${th}" preserveAspectRatio="xMidYMin slice"/></g>
<rect x=".75" y=".75" width="${w - 1.5}" height="${frameH - 1.5}" rx="16" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/>
<text x="6" y="${frameH + 46}" ${sans} font-size="32" font-weight="800" fill="#f2f4ff" letter-spacing="-.5">${esc(title)}</text>
${wrap(desc, Math.floor((w - 100) / 11)).map((l, i) => `<text x="6" y="${frameH + 80 + i * 26}" ${sans} font-size="19" fill="#9aa0c5">${esc(l)}</text>`).join('')}
<circle cx="${w - 32}" cy="${frameH + 36}" r="22" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>
<text x="${w - 32}" y="${frameH + 45}" text-anchor="middle" ${sans} font-size="24" fill="#f2f4ff">↗</text></g>`);
}

// Section heading in the site's style: accent rule, mono label, big headline, supporting line.
function section({ label, head, sub, body = '', h = 230 }) {
  return svg(1200, h, `${label}: ${head}`, `${frame()}
<line x1="60" y1="62" x2="112" y2="62" stroke="${ACCENT}" stroke-width="2"/>
<text x="128" y="68" ${mono} font-size="17" letter-spacing="4" fill="${ACCENT}">${esc(label)}</text>
<text x="60" y="140" ${sans} font-size="58" font-weight="800" fill="#f2f4ff" letter-spacing="-1.5">${esc(head)}</text>
${sub ? `<text x="60" y="190" ${sans} font-size="22" fill="#9aa0c5">${esc(sub)}</text>` : ''}${body}`);
}

fs.writeFileSync(out + 'work-heading.svg', section({ label: 'SELECTED WORK', head: "Projects I've designed and built.", sub: 'Websites and apps built with Team Redesign, for clients and for ourselves.' }));

// Row 1 (wide + narrow) and row 2 (two equal), as on the site.
fs.writeFileSync(out + 'card-shiftline.svg', card({ w: 780, h: 560, frameH: 400, thumb: 'shiftline.jpg', title: 'Shiftline Checklists', desc: 'Opening and closing shift checklists for hospitality teams.' }));
fs.writeFileSync(out + 'card-team.svg', card({ w: 390, h: 560, frameH: 400, thumb: 'team.jpg', title: 'Team Redesign', desc: 'The website for our redesign studio.' }));
fs.writeFileSync(out + 'card-hotel.svg', card({ w: 576, h: 470, frameH: 333, thumb: 'hotel.jpg', title: 'Hotel Hera Lodge', desc: 'The website for Hotel Hera Lodge.' }));
fs.writeFileSync(out + 'card-reservations.svg', card({ w: 576, h: 470, frameH: 333, thumb: 'reservations.jpg', title: 'Hera Lodge Reservations', desc: 'Online guest reservations for Hotel Hera Lodge.' }));

// About: heading, two paragraphs and the three pillars.
const pillars = [['Design', 'Intuitive interfaces and design systems with a strong eye for detail.'], ['Develop', 'Full-stack websites and web apps, built clean, fast and ready for every screen.'], ['Deliver', 'Scalable, accessible products shipped with care and clear communication.']];
fs.writeFileSync(out + 'about.svg', section({
  label: 'ABOUT', head: 'A design-minded web developer.', sub: '', h: 470,
  body: `${wrap("I'm Sazzad, a software engineer and web developer. I design interfaces and write the code behind them, so what you get is easy to use and quick to load.", 92).map((l, i) => `<text x="60" y="${184 + i * 30}" ${sans} font-size="22" fill="#cfd3f0">${esc(l)}</text>`).join('')}
${wrap('I work with businesses and individuals on new websites, redesigns and web apps, from first idea to launch.', 92).map((l, i) => `<text x="60" y="${250 + i * 30}" ${sans} font-size="22" fill="#9aa0c5">${esc(l)}</text>`).join('')}
${pillars.map(([t, d], i) => `<g transform="translate(${60 + i * 372} 316)"><line x1="0" y1="0" x2="330" y2="0" stroke="#fff" stroke-opacity=".14"/><text y="44" ${sans} font-size="28" font-weight="800" fill="#f2f4ff">${t}</text>${wrap(d, 34).map((l, j) => `<text y="${78 + j * 25}" ${sans} font-size="18" fill="#9aa0c5">${esc(l)}</text>`).join('')}</g>`).join('')}`,
}));

fs.writeFileSync(out + 'studio.svg', section({
  label: 'STUDIO', head: 'I also run Team Redesign.', h: 280,
  body: `${wrap('A website redesign studio. We rebuild confusing, slow or outdated sites so visitors see what you do and how to reach you.', 92).map((l, i) => `<text x="60" y="${184 + i * 30}" ${sans} font-size="22" fill="#9aa0c5">${esc(l)}</text>`).join('')}
<text x="60" y="254" ${sans} font-size="21" font-weight="700" fill="${ACCENT}">Visit teamredesign.com ↗</text>`,
}));

fs.writeFileSync(out + 'contact.svg', section({
  label: 'CONTACT', head: "Let's work together.", h: 250,
  body: `<text x="60" y="184" ${sans} font-size="22" fill="#9aa0c5">Got a website or app in mind? Write to me directly.</text>
<text x="60" y="224" ${mono} font-size="22" font-weight="700" fill="${ACCENT}">sazzadali@teamredesign.com</text>`,
}));
