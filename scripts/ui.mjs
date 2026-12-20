// Shared building blocks for the profile READMEs: calm dark panels, one accent colour.
const sans = `font-family="'Segoe UI',Helvetica,Arial,sans-serif"`;
const mono = `font-family="'JetBrains Mono',Consolas,monospace"`;
const esc = (s) => s.replace(/&(?!amp;)/g, '&amp;');
const wrap = (text, n) => {
  const lines = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if ((cur + ' ' + w).trim().length > n) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
};
const defs = (accent) => `<defs>
<linearGradient id="a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3DE08A"/><stop offset="1" stop-color="${accent}"/></linearGradient>
<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter>
<pattern id="d" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#fff" fill-opacity=".07"/></pattern></defs>`;
const svg = (w, h, label, accent, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${defs(accent)}${body}</svg>`;
const panel = (w, h, r = 22) => `<rect width="${w}" height="${h}" rx="${r}" fill="#080d0b"/><rect width="${w}" height="${h}" rx="${r}" fill="url(#d)"/>`;
const edge = (w, h, r = 22) => `<rect x=".75" y=".75" width="${w - 1.5}" height="${h - 1.5}" rx="${r}" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="1.5"/>`;

// Personal title banner.
export function personalBanner({ name, role, line, status }) {
  const W = 1200, H = 340, accent = '#E2FF7A';
  return svg(W, H, `${name}: ${role}`, accent, `<clipPath id="c"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<g clip-path="url(#c)">${panel(W, H)}
<ellipse cx="1040" cy="40" rx="260" ry="120" fill="#2EBD74" fill-opacity=".16" filter="url(#b)"/>
<text x="64" y="70" ${mono} font-size="20" fill="#6f9a86">hello, world<tspan fill="#3DE08A">_<animate attributeName="opacity" values="1;0;1" dur="1.2s" repeatCount="indefinite"/></tspan></text>
<g transform="translate(${W - 64 - status.length * 11.5 - 60} 36)"><rect width="${status.length * 11.5 + 60}" height="40" rx="20" fill="#3DE08A" fill-opacity=".1" stroke="#3DE08A" stroke-opacity=".45"/><circle cx="22" cy="20" r="5" fill="#3DE08A"><animate attributeName="opacity" values="1;.3;1" dur="2.4s" repeatCount="indefinite"/></circle><text x="40" y="26" ${mono} font-size="16" fill="#cfe3d8">${esc(status)}</text></g>
<text x="60" y="196" ${sans} font-size="112" font-weight="800" fill="#fff" letter-spacing="-3.5">${esc(name)}</text>
<rect x="64" y="218" width="96" height="6" rx="3" fill="url(#a)"/>
<text x="64" y="274" ${sans} font-size="32" fill="#e6f2ec">${esc(role)}</text>
<text x="64" y="312" ${mono} font-size="19" fill="#6f9a86">${esc(line)}</text></g>${edge(W, H)}`);
}

// Org hero: embedded animated logo, headline and one supporting line.
export function orgHero({ logoGif, lead, accent, sub, ticks }) {
  const W = 1200, H = 424;
  return svg(W, H, `Team Redesign: ${lead} ${accent}`, '#E2FF7A', `<clipPath id="c"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<g clip-path="url(#c)">${panel(W, H)}
<ellipse cx="1000" cy="70" rx="300" ry="130" fill="#2EBD74" fill-opacity=".15" filter="url(#b)"/>
<clipPath id="lc"><rect x="64" y="52" width="400" height="115" rx="18"/></clipPath>
<image href="data:image/gif;base64,${logoGif}" x="64" y="52" width="400" height="115" clip-path="url(#lc)" preserveAspectRatio="xMidYMid slice"/>
<rect x="64.75" y="52.75" width="398.5" height="113.5" rx="18" fill="none" stroke="#3DE08A" stroke-opacity=".4" stroke-width="1.5"/>
<text x="60" y="258" ${sans} font-size="72" font-weight="800" fill="#fff" letter-spacing="-2">${esc(lead)}</text>
<text x="60" y="330" ${sans} font-size="72" font-weight="800" fill="url(#a)" letter-spacing="-2">${esc(accent)}</text>
<text x="64" y="382" ${sans} font-size="24" fill="#a9c2b5">${esc(sub)}</text>
<text x="${W - 64}" y="90" text-anchor="end" ${mono} font-size="17" fill="#6f9a86" letter-spacing="1">${ticks.map(esc).join('  ·  ')}</text></g>${edge(W, H)}`);
}

// One numbered "index" row for a project.
export function row({ n, title, desc, stack, domain, accent = '#3DE08A' }) {
  const W = 1200, H = 108;
  return svg(W, H, `${title}: ${desc} (${domain})`, accent, `<clipPath id="c"><rect width="${W}" height="${H}" rx="16"/></clipPath>
<g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="#080d0b"/><rect width="5" height="${H}" fill="${accent}"/></g>
<text x="44" y="64" ${mono} font-size="24" font-weight="700" fill="${accent}">${String(n).padStart(2, '0')}</text>
<text x="112" y="50" ${sans} font-size="35" font-weight="800" fill="#fff" letter-spacing="-.5">${esc(title)}</text>
<text x="112" y="84" ${sans} font-size="21" fill="#9db3a7">${esc(desc)}</text>
<text x="1090" y="48" text-anchor="end" ${mono} font-size="19" font-weight="700" fill="${accent}">${esc(domain)}</text>
<text x="1090" y="82" text-anchor="end" ${mono} font-size="16" fill="#6f9a86">${esc(stack)}</text>
<text x="1146" y="66" text-anchor="middle" ${sans} font-size="38" fill="${accent}">↗</text>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="16" fill="none" stroke="#fff" stroke-opacity=".09" stroke-width="1.5"/>`);
}

// Three calm columns.
export function steps(items) {
  const W = 1200, H = 262;
  return svg(W, H, items.map((i) => `${i.n} ${i.title}: ${i.desc}`).join('. '), '#E2FF7A', `${panel(W, H)}
${items.map((it, i) => `<g transform="translate(${64 + i * 380} 0)"><text y="86" ${mono} font-size="40" font-weight="700" fill="#3DE08A">${it.n}</text><text y="134" ${sans} font-size="31" font-weight="800" fill="#fff">${esc(it.title)}</text>${wrap(it.desc, 32).map((l, j) => `<text y="${170 + j * 26}" ${sans} font-size="19" fill="#9db3a7">${esc(l)}</text>`).join('')}</g>${i ? `<line x1="${44 + i * 380}" y1="48" x2="${44 + i * 380}" y2="${H - 48}" stroke="#fff" stroke-opacity=".1"/>` : ''}`).join('')}${edge(W, H)}`);
}
