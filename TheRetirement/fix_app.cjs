const fs = require('fs');
const file = 'src/App.tsx';
let content = fs.readFileSync(file, 'utf-8');
let fixed = content.split('\\n').join('\n');
fs.writeFileSync(file, fixed, 'utf-8');
console.log('Fixed');
