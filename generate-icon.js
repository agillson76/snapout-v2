const fs = require('fs');

// SVG icon - 512x512, dark theme matching the app
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1A1A2E"/>
      <stop offset="50%" style="stop-color:#2D1B4E"/>
      <stop offset="100%" style="stop-color:#1A0A2E"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="512" height="512" rx="80" fill="url(#bg)"/>

  <!-- 16 step dots arranged in a circle -->
  ${Array.from({length: 16}, (_, i) => {
    const angle = (i / 16) * 2 * Math.PI - Math.PI / 2;
    const r = 210;
    const cx = 256 + r * Math.cos(angle);
    const cy = 256 + r * Math.sin(angle);
    const colors = ['#FF6B35','#FFD93D','#1DAA8E','#FF4D6D','#3DBDE8'];
    const color = colors[i % colors.length];
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10" fill="${color}" opacity="0.85"/>`;
  }).join('\n  ')}

  <!-- Connecting ring -->
  <circle cx="256" cy="256" r="210" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
  <circle cx="256" cy="256" r="155" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>

  <!-- App name -->
  <text x="256" y="232" font-family="Arial Black, sans-serif" font-size="88" font-weight="900"
    text-anchor="middle" fill="#FFFFFF" letter-spacing="-2">Snap</text>
  <text x="256" y="320" font-family="Arial Black, sans-serif" font-size="88" font-weight="900"
    text-anchor="middle" fill="#FF6B35" letter-spacing="-2">Out</text>

  <!-- Tagline -->
  <text x="256" y="368" font-family="Arial, sans-serif" font-size="22" font-weight="400"
    text-anchor="middle" fill="rgba(255,255,255,0.5)" letter-spacing="3">16 STEPS</text>
</svg>`;

fs.writeFileSync('assets/icon.svg', svg);
console.log('SVG saved to assets/icon.svg');
