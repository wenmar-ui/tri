const fs = require('fs');

const file = 'src/components/Navbar.tsx';
let content = fs.readFileSync(file, 'utf8');

// Ensure Link is imported
if (!content.includes("import { Link } from 'react-router-dom';")) {
  content = content.replace("import { Menu, X, ChevronDown } from 'lucide-react';", "import { Menu, X, ChevronDown } from 'lucide-react';\nimport { Link } from 'react-router-dom';");
}

// Replace Primary Links button with Link
const targetPrimaryBtn = `<button
                  key={item.id}
                  id={\`nav-link-\${item.id}\`}
                  onClick={() => setActiveTab(item.id)}
                  className={\`text-sm font-semibold tracking-wide transition-colors \${
                    activeTab === item.id
                      ? (isDarkHero ? 'text-white border-b-2 border-white pb-0.5' : 'text-brand-blue border-b-2 border-brand-blue pb-0.5')
                      : (isDarkHero ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-brand-blue')
                  }\`}
                >`;

const replacementPrimaryBtn = `<Link
                  key={item.id}
                  to={item.id === 'home' ? '/' : \`/\${item.id}\`}
                  id={\`nav-link-\${item.id}\`}
                  onClick={() => setActiveTab(item.id)}
                  className={\`text-sm font-semibold tracking-wide transition-colors \${
                    activeTab === item.id
                      ? (isDarkHero ? 'text-white border-b-2 border-white pb-0.5' : 'text-brand-blue border-b-2 border-brand-blue pb-0.5')
                      : (isDarkHero ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-brand-blue')
                  }\`}
                >`;

if (content.includes(targetPrimaryBtn)) {
  content = content.replace(targetPrimaryBtn, replacementPrimaryBtn);
  content = content.replace(/<\/button>\s*\{\/\* Services Dropdown \*\/\}/, '</Link>\n\n              {/* Services Dropdown */}');
}

// Replace Mobile Primary Links button with Link
const targetMobileBtn = `<button
                  key={item.id}
                  id={\`mobile-nav-link-\${item.id}\`}
                  onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                  className={\`w-full text-left px-4 py-3 text-base font-semibold transition-colors \${
                    activeTab === item.id
                      ? 'text-brand-blue bg-blue-50/50'
                      : 'text-gray-700 hover:text-brand-blue hover:bg-slate-50'
                  }\`}
                >`;

const replacementMobileBtn = `<Link
                  key={item.id}
                  to={item.id === 'home' ? '/' : \`/\${item.id}\`}
                  id={\`mobile-nav-link-\${item.id}\`}
                  onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                  className={\`w-full block text-left px-4 py-3 text-base font-semibold transition-colors \${
                    activeTab === item.id
                      ? 'text-brand-blue bg-blue-50/50'
                      : 'text-gray-700 hover:text-brand-blue hover:bg-slate-50'
                  }\`}
                >`;

if (content.includes(targetMobileBtn)) {
  content = content.replace(targetMobileBtn, replacementMobileBtn);
  // We need to replace the closing tag too. Let's do it globally for Link replacements if possible, 
  // but it's tricky without a DOM parser. Let's do a simple regex for closing button right after.
  // Actually, wait, replacing </button> to </Link> for just those is hard.
  // Let's use a regex to replace `<button ...>{item.label}</button>` to `<Link ...>{item.label}</Link>`.
}

fs.writeFileSync(file, content);
console.log("Patched Navbar.tsx part 1");
