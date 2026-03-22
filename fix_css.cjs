const fs = require('fs');

const cssPath = '/Users/arshbhattarai/Desktop/jspractice/hearingapp/hearwell-app/hearwell-app/src/index.css';
let css = fs.readFileSync(cssPath, 'utf8');

css += `
/* GLOBAL DESIGN IMPROVEMENTS */
button, a, .chip, .card {
  transition: all var(--t-fast);
}

button:hover:not(:disabled), a:hover, [class*="chip"]:hover {
  filter: brightness(0.95);
}

.number-font, [class*="numeric"], [class*="count"], [class*="value"], [class*="score"], [class*="date"] {
  font-family: var(--font-mono) !important;
}

[id$="-screen"] {
  background: var(--bg);
}
`;

fs.writeFileSync(cssPath, css);
console.log('Appended global fixes to index.css');
