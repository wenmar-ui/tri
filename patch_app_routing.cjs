const fs = require('fs');

const appFile = 'src/App.tsx';
let content = fs.readFileSync(appFile, 'utf8');

// Replace the routing extraction block
const targetBlock = `  const pathPart = location.pathname.substring(1);
  const tabList = ['home', 'medicare', 'annuities', 'trust', 'taxes', 'magazine', 'articles', 'planning-tools', 'about', 'mission', 'privacy', 'terms', 'disclaimer'];
  
  const activeTab = tabList.includes(pathPart) ? pathPart : 'home';
  
  const urlParams = new URLSearchParams(location.search);
  const articlesDeepLink = urlParams.get('topic') || null;`;

const replacementBlock = `  let pathPart = location.pathname.substring(1);
  const tabList = ['home', 'medicare', 'annuities', 'trust', 'taxes', 'magazine', 'articles', 'planning-tools', 'about', 'mission', 'privacy', 'terms', 'disclaimer'];
  
  let articlesDeepLink = new URLSearchParams(location.search).get('topic') || null;

  // Handle advanced SEO deep-linking for /articles/slug
  if (pathPart.startsWith('articles/')) {
    articlesDeepLink = pathPart.substring('articles/'.length);
    pathPart = 'articles';
  }
  
  const activeTab = tabList.includes(pathPart) ? pathPart : 'home';`;

if (content.includes(targetBlock)) {
  content = content.replace(targetBlock, replacementBlock);
} else {
  console.log("Could not find the target routing block in App.tsx.");
}

// Replace the handleSetActiveTab function
const targetHandleSet = `    let targetUrl = newTab === 'home' ? '/' : \`/\${newTab}\`;
    if (topicId) {
      targetUrl += \`?topic=\${topicId}\`;
    }`;

const replacementHandleSet = `    let targetUrl = newTab === 'home' ? '/' : \`/\${newTab}\`;
    if (topicId && newTab === 'articles') {
      targetUrl = \`/articles/\${topicId}\`;
    } else if (topicId) {
      targetUrl += \`?topic=\${topicId}\`;
    }`;

if (content.includes(targetHandleSet)) {
  content = content.replace(targetHandleSet, replacementHandleSet);
  console.log("Successfully patched routing logic in App.tsx.");
} else {
  console.log("Could not find the handleSetActiveTab block in App.tsx.");
}

fs.writeFileSync(appFile, content);
