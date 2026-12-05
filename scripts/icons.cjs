// Renders PNG app icons from public/icon.svg and public/icon-maskable.svg (drawn by hand: brick wall and trowel). Run: node scripts/icons.cjs
const { chromium } = require(process.env.PW || 'playwright');
const fs = require('fs'), path = require('path');
const svg = fs.readFileSync(path.join(__dirname, '../public/icon.svg'), 'utf8');
const maskable = fs.readFileSync(path.join(__dirname, '../public/icon-maskable.svg'), 'utf8'); // full-bleed, trowel inside the safe zone
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [name, size, s] of [['icon-192.png', 192, svg], ['icon-512.png', 512, svg], ['apple-touch-icon.png', 180, maskable], ['icon-512-maskable.png', 512, maskable]]) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<style>html,body{margin:0;background:transparent}</style>${s.replace('<svg ', `<svg width="${size}" height="${size}" `)}`);
    await p.screenshot({ path: path.join(__dirname, '../public', name), omitBackground: true });
  }
  await b.close();
})();
