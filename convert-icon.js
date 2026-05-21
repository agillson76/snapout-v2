const sharp = require('sharp');
const fs = require('fs');

const svg = fs.readFileSync('assets/icon.svg');

// 512x512 icon for Play Store
sharp(svg).resize(512, 512).png().toFile('assets/icon-512.png', (err) => {
  if (err) console.error(err);
  else console.log('Done: assets/icon-512.png');
});

// 1024x500 feature graphic
const featureSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1A1A2E"/>
      <stop offset="50%" style="stop-color:#2D1B4E"/>
      <stop offset="100%" style="stop-color:#1A0A2E"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="500" fill="url(#bg)"/>
  <text x="512" y="190" font-family="Arial Black, sans-serif" font-size="120" font-weight="900"
    text-anchor="middle" fill="#FFFFFF" letter-spacing="-3">Snap<tspan fill="#FF6B35">Out</tspan></text>
  <text x="512" y="270" font-family="Arial, sans-serif" font-size="32"
    text-anchor="middle" fill="rgba(255,255,255,0.7)">Your mental health companion</text>
  <text x="512" y="330" font-family="Arial, sans-serif" font-size="24"
    text-anchor="middle" fill="#FFD93D" letter-spacing="4">16 STEPS · FREE · OFFLINE</text>
</svg>`;

fs.writeFileSync('assets/feature-graphic.svg', featureSvg);
sharp(Buffer.from(featureSvg)).resize(1024, 500).png().toFile('assets/feature-graphic.png', (err) => {
  if (err) console.error(err);
  else console.log('Done: assets/feature-graphic.png');
});
