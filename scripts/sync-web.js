// copies the web app (../public, or ./web if present) into www/ for bundling in the APK
const fs = require('fs'), path = require('path');
const src = [path.join(__dirname, '..', 'web'), path.join(__dirname, '..', '..', 'public')].find((p) => fs.existsSync(p));
if (!src) throw new Error('web app folder not found');
const dest = path.join(__dirname, '..', 'www');
fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(src, dest, { recursive: true });
for (const f of ['sw.js']) fs.rmSync(path.join(dest, f), { force: true }); // not needed inside the app
console.log('web app copied from', src);
