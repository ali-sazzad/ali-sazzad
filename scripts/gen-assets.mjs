// Generates the SVGs used by README.md. Run: node scripts/gen-assets.mjs
import fs from 'fs';
import { personalBanner, row } from './ui.mjs';
const out = 'assets/';
fs.writeFileSync(out + 'banner.svg', personalBanner({
  name: 'Sazzad Ali',
  role: 'Web developer & UI designer',
  line: 'Next.js · TypeScript · UI/UX · AI-powered products',
  status: 'Open to work · Australia',
}));
[
  ['shiftline', 'Shiftline Checklists', 'Digital shift checklists for hospitality teams. PDF reports, no logins.', 'Next.js · React · TypeScript', 'shiftline.teamredesign.com', '#B5D86A'],
  ['team', 'Team Redesign', 'Website redesign studio. We redesign confusing websites.', 'Next.js · React · TypeScript', 'teamredesign.com', '#3DE08A'],
  ['hotel', 'Hotel Hera Lodge', 'Official website of a hotel in Tilganga, Kathmandu.', 'Next.js · React · TypeScript', 'hotelheralodge.com', '#6EE7A8'],
  ['reservations', 'HHL Reservations', 'Online guest reservations for Hotel Hera Lodge.', 'Next.js · PWA · Apps Script', 'reserve.hotelheralodge.com', '#E2FF7A'],
].forEach(([id, title, desc, stack, domain, accent], i) => fs.writeFileSync(`${out}r-${id}.svg`, row({ n: i + 1, title, desc, stack, domain, accent })));
