const fs = require('fs');

const file = 'src/components/Navbar.tsx';
let content = fs.readFileSync(file, 'utf8');

// Ensure Link is imported
if (!content.includes("import { Link } from 'react-router-dom';")) {
  content = content.replace("import { Menu, X, ChevronDown } from 'lucide-react';", "import { Menu, X, ChevronDown } from 'lucide-react';\nimport { Link } from 'react-router-dom';");
}

// Helper to replace a specific button block mapping to Link
function replaceButton(searchBlock, replaceBlock) {
  if (content.includes(searchBlock)) {
    content = content.replace(searchBlock, replaceBlock);
  } else {
    console.warn("Could not find block:\n" + searchBlock);
  }
}

const primaryFind = `              {primaryItems.map((item) => (
                <button
                  key={item.id}
                  id={\`nav-link-\${item.id}\`}
                  onClick={() => setActiveTab(item.id)}
                  className={\`text-sm font-semibold tracking-wide transition-colors \${
                    activeTab === item.id
                      ? (isDarkHero ? 'text-white border-b-2 border-white pb-0.5' : 'text-brand-blue border-b-2 border-brand-blue pb-0.5')
                      : (isDarkHero ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-brand-blue')
                  }\`}
                >
                  {item.label}
                </button>
              ))}`;

const primaryRep = `              {primaryItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.id === 'home' ? '/' : \`/\${item.id}\`}
                  id={\`nav-link-\${item.id}\`}
                  onClick={() => setActiveTab(item.id)}
                  className={\`text-sm font-semibold tracking-wide transition-colors \${
                    activeTab === item.id
                      ? (isDarkHero ? 'text-white border-b-2 border-white pb-0.5' : 'text-brand-blue border-b-2 border-brand-blue pb-0.5')
                      : (isDarkHero ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-brand-blue')
                  }\`}
                >
                  {item.label}
                </Link>
              ))}`;

replaceButton(primaryFind, primaryRep);

const dropdownItemFind = `                    {serviceItems.map((item) => (
                      <button
                        key={item.id}
                        id={\`nav-dropdown-item-\${item.id}\`}
                        onClick={() => { setActiveTab(item.id); setIsServicesOpen(false); }}
                        className={\`text-left px-4 py-2.5 text-sm font-medium rounded-md transition-colors \${
                          activeTab === item.id 
                            ? 'bg-blue-50 text-brand-blue' 
                            : 'text-gray-700 hover:bg-gray-50 hover:text-brand-blue'
                        }\`}
                      >
                        {item.label}
                      </button>
                    ))}`;

const dropdownItemRep = `                    {serviceItems.map((item) => (
                      <Link
                        key={item.id}
                        to={item.id === 'home' ? '/' : \`/\${item.id}\`}
                        id={\`nav-dropdown-item-\${item.id}\`}
                        onClick={() => { setActiveTab(item.id); setIsServicesOpen(false); }}
                        className={\`block text-left px-4 py-2.5 text-sm font-medium rounded-md transition-colors \${
                          activeTab === item.id 
                            ? 'bg-blue-50 text-brand-blue' 
                            : 'text-gray-700 hover:bg-gray-50 hover:text-brand-blue'
                        }\`}
                      >
                        {item.label}
                      </Link>
                    ))}`;

replaceButton(dropdownItemFind, dropdownItemRep);

const secondaryFind = `                {secondaryItems.map((item) => (
                  <button
                    key={item.id}
                    id={\`nav-secondary-item-\${item.id}\`}
                    onClick={() => setActiveTab(item.id)}
                    className="text-xs font-bold uppercase tracking-wider transition-colors text-black hover:text-[#048BD4]"
                  >
                    {item.label}
                  </button>
                ))}`;

const secondaryRep = `                {secondaryItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id === 'home' ? '/' : \`/\${item.id}\`}
                    id={\`nav-secondary-item-\${item.id}\`}
                    onClick={() => setActiveTab(item.id)}
                    className="text-xs font-bold uppercase tracking-wider transition-colors text-black hover:text-[#048BD4]"
                  >
                    {item.label}
                  </Link>
                ))}`;

replaceButton(secondaryFind, secondaryRep);

const mobilePrimaryFind = `                {primaryItems.map((item) => (
                  <button
                    key={item.id}
                    id={\`mobile-nav-link-\${item.id}\`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className={\`text-left py-2.5 text-base font-semibold \${
                      activeTab === item.id ? 'text-brand-blue' : 'text-gray-800'
                    }\`}
                  >
                    {item.label}
                  </button>
                ))}`;

const mobilePrimaryRep = `                {primaryItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id === 'home' ? '/' : \`/\${item.id}\`}
                    id={\`mobile-nav-link-\${item.id}\`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className={\`block text-left py-2.5 text-base font-semibold \${
                      activeTab === item.id ? 'text-brand-blue' : 'text-gray-800'
                    }\`}
                  >
                    {item.label}
                  </Link>
                ))}`;

replaceButton(mobilePrimaryFind, mobilePrimaryRep);

const mobileTopicsFind = `                {serviceItems.map((item) => (
                  <button
                    key={item.id}
                    id={\`mobile-nav-topic-\${item.id}\`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className={\`text-left py-2 text-sm font-medium \${
                      activeTab === item.id ? 'text-brand-blue' : 'text-gray-600'
                    }\`}
                  >
                    {item.label}
                  </button>
                ))}`;

const mobileTopicsRep = `                {serviceItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id === 'home' ? '/' : \`/\${item.id}\`}
                    id={\`mobile-nav-topic-\${item.id}\`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className={\`block text-left py-2 text-sm font-medium \${
                      activeTab === item.id ? 'text-brand-blue' : 'text-gray-600'
                    }\`}
                  >
                    {item.label}
                  </Link>
                ))}`;

replaceButton(mobileTopicsFind, mobileTopicsRep);

const mobileSecondaryFind = `                {secondaryItems.map((item) => (
                  <button
                    key={item.id}
                    id={\`mobile-nav-secondary-\${item.id}\`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className="text-left py-2 text-sm text-gray-600"
                  >
                    {item.label}
                  </button>
                ))}`;

const mobileSecondaryRep = `                {secondaryItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id === 'home' ? '/' : \`/\${item.id}\`}
                    id={\`mobile-nav-secondary-\${item.id}\`}
                    onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
                    className="block text-left py-2 text-sm text-gray-600"
                  >
                    {item.label}
                  </Link>
                ))}`;

replaceButton(mobileSecondaryFind, mobileSecondaryRep);

fs.writeFileSync(file, content);
console.log("Patched Navbar.tsx properly");
