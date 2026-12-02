// Copies the web app into ./www so Capacitor can bundle it into the Android app.
// Run from the repository root:  node scripts/prepare-www.js
const fs = require('fs'), path = require('path');
const root = process.env.SRC_ROOT || path.join(__dirname, '..');
const out = path.join(__dirname, '..', 'www');
const items = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'icon.svg', 'pdf', 'exercises'];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const it of items) {
  const from = path.join(root, it);
  if (!fs.existsSync(from)) { console.warn('skip (missing):', it); continue; }
  fs.cpSync(from, path.join(out, it), { recursive: true });
}
const cap = path.join(__dirname, '..', 'node_modules', '@capacitor', 'core', 'dist', 'capacitor.js');
fs.copyFileSync(cap, path.join(out, 'capacitor.js'));
console.log('www ready:', fs.readdirSync(out).join(', '));
