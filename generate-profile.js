const sharp = require('sharp');
const fs = require('fs');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1A1A2E"/>
      <stop offset="100%" style="stop-color:#2D1B4E"/>
    </linearGradient>
  </defs>

  <!-- Background circle -->
  <circle cx="200" cy="200" r="200" fill="url(#bg)"/>

  <!-- Outer ring of dots -->
  ${Array.from({length: 16}, (_, i) => {
    const angle = (i / 16) * 2 * Math.PI - Math.PI / 2;
    const r = 165;
    const cx = 200 + r * Math.cos(angle);
    const cy = 200 + r * Math.sin(angle);
    const colors = ['#FF6B35','#FFD93D','#1DAA8E','#FF4D6D','#3DBDE8'];
    const color = colors[i % colors.length];
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="9" fill="${color}" opacity="0.9"/>`;
  }).join('\n  ')}

  <!-- Ring -->
  <circle cx="200" cy="200" r="165" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>

  <!-- Text -->
  <text x="200" y="182" font-family="Arial Black, sans-serif" font-size="72" font-weight="900"
    text-anchor="middle" fill="#FFFFFF">Snap</text>
  <text x="200" y="255" font-family="Arial Black, sans-serif" font-size="72" font-weight="900"
    text-anchor="middle" fill="#FF6B35">Out</text>
</svg>`;

sharp(Buffer.from(svg)).resize(400, 400).png().toFile('assets/profile-pic.png', (err) => {
  if (err) console.error(err);
  else console.log('Done: assets/profile-pic.png');
});
