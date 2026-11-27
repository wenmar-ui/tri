const fs = require('fs');

function replaceTabs(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/\?tab=/g, '');
  fs.writeFileSync(filePath, content);
}

replaceTabs('public/sitemap.xml');
replaceTabs('public/llms.txt');
