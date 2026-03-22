const fs = require('fs');
const path = require('path');

const srcDir = '/Users/arshbhattarai/Desktop/jspractice/hearingapp/hearwell-app/hearwell-app/src';

const files = require('child_process').execSync(`find ${srcDir} -name "*.tsx" -o -name "*.ts"`).toString().split('\n').filter(Boolean);

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let newContent = content.replace(/ease:\s*\[0\.4,\s*0,\s*0\.2,\s*1\]/g, "ease: [0.4, 0, 0.2, 1] as any");
  if (content !== newContent) {
    fs.writeFileSync(f, newContent);
    console.log(`Fixed ${f}`);
  }
});
