const fs = require('fs');

const entries = JSON.parse(fs.readFileSync('guestbook.json', 'utf8'));
const recent = entries.slice(-6).reverse();

const logLines = recent
  .map((e) => `> @${e.user}: ${e.msg}`)
  .join('\n');

const terminalBlock = `<!-- TERMINAL-START -->
\`\`\`text
========================================================================
  DAVIT533 // POTATO KING   |   LIVE VISITOR TERMINAL (${entries.length} SIGNATURES)
========================================================================
${logLines}
========================================================================
\`\`\`
<!-- TERMINAL-END -->`;

let readme = fs.readFileSync('README.md', 'utf8');
readme = readme.replace(
  /<!-- TERMINAL-START -->[\s\S]*<!-- TERMINAL-END -->/,
  terminalBlock
);

fs.writeFileSync('README.md', readme);
console.log('Updated README terminal successfully.');
