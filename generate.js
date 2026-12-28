const fs = require('fs');

const entries = JSON.parse(fs.readFileSync('guestbook.json', 'utf8'));
const recent = entries.slice(-5).reverse();

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .slice(0, 58);

const rows = recent
  .map((entry, i) => {
    const y = 165 + i * 32;
    const user = escapeXml(entry.user);
    const msg = escapeXml(entry.msg);
    return `
  <text x="40" y="${y}" class="log-user">@${user}:</text>
  <text x="190" y="${y}" class="log-msg">${msg}</text>`;
  })
  .join('');

const svg = `<svg width="800" height="340" viewBox="0 0 800 340" fill="none" xmlns="http://w3.org">
  <style>
    .bg { fill: #0d1117; stroke: #ff007f; stroke-width: 2; }
    .title { font: 700 26px 'Segoe UI', Ubuntu, Sans-Serif; fill: #ffffff; }
    .sub { font: 400 15px 'Courier New', monospace; fill: #00f5d4; }
    .header { font: 700 14px 'Courier New', monospace; fill: #ff007f; }
    .log-user { font: 700 14px 'Courier New', monospace; fill: #ffd166; }
    .log-msg { font: 400 14px 'Courier New', monospace; fill: #e6edf3; }
    .cursor { fill: #ff007f; animation: blink 1s step-end infinite; }
    @keyframes blink { 50% { opacity: 0; } }
  </style>
  <rect class="bg" x="2" y="2" width="796" height="336" rx="12" />
  <circle cx="24" cy="24" r="6" fill="#ff5f56" />
  <circle cx="44" cy="24" r="6" fill="#ffbd2e" />
  <circle cx="64" cy="24" r="6" fill="#27c93f" />
  
  <text x="40" y="72" class="title">Davit533 // Potato King</text>
  <text x="40" y="102" class="sub">&gt; Interactive Terminal — Total Visitors: ${entries.length}</text>
  <rect class="cursor" x="450" y="88" width="9" height="16" />

  <line x1="40" y1="122" x2="760" y2="122" stroke="#30363d" stroke-width="1" />
  <text x="40" y="142" class="header">[ LIVE VISITOR LOG ]</text>
  ${rows}
</svg>`;

fs.writeFileSync('terminal.svg', svg);
console.log('Generated terminal.svg successfully.');
