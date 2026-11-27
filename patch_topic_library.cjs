const fs = require('fs');

const file = 'src/components/TopicLibrary.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Add useNavigate import
if (!content.includes("import { useNavigate } from 'react-router-dom';")) {
  content = content.replace(
    "import { useState, useEffect } from 'react';",
    "import { useState, useEffect } from 'react';\nimport { useNavigate } from 'react-router-dom';"
  );
}

// 2. Add navigate instance
if (!content.includes("const navigate = useNavigate();")) {
  content = content.replace(
    "const [expandedTopicId, setExpandedTopicId] = useState<string | null>(initialExpandedTopicId ?? null);",
    "const [expandedTopicId, setExpandedTopicId] = useState<string | null>(initialExpandedTopicId ?? null);\n  const navigate = useNavigate();"
  );
}

// 3. Update useEffect for expandedTopicId to handle navigate
const targetUseEffect = `  useEffect(() => {
    if (expandedTopicId) {
      const topic = topics.find(t => t.id === expandedTopicId);
      if (topic) {
        document.title = \`\${topic.title} | Educational Resource Library\`;`;

const replacementUseEffect = `  useEffect(() => {
    navigate(expandedTopicId ? \`/articles/\${expandedTopicId}\` : '/articles', { replace: true });
    if (expandedTopicId) {
      const topic = topics.find(t => t.id === expandedTopicId);
      if (topic) {
        document.title = \`\${topic.title} | Educational Resource Library\`;`;

if (content.includes(targetUseEffect)) {
  content = content.replace(targetUseEffect, replacementUseEffect);
}

// 4. Inject Article schema into the expanded topic
const targetSchemaLoc = `<div className="p-8 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 bg-brand-grey/25 px-3.5 py-1.5 rounded-lg border border-brand-grey">`;

const replacementSchemaLoc = `<div className="p-8 space-y-6">
                    <Helmet>
                      <script type="application/ld+json">
                        {\`
                          {
                            "@context": "https://schema.org",
                            "@type": "Article",
                            "headline": "\${topic.title}",
                            "description": "\${topic.description}",
                            "datePublished": "\${topic.publishDate.split(' · ')[0]}",
                            "author": {
                              "@type": "Organization",
                              "name": "The Retirement Institute"
                            },
                            "publisher": {
                              "@type": "Organization",
                              "name": "The Retirement Institute",
                              "logo": {
                                "@type": "ImageObject",
                                "url": "https://theretirementinstitute.org/images/trei_logo.png"
                              }
                            },
                            "mainEntityOfPage": {
                              "@type": "WebPage",
                              "@id": "https://theretirementinstitute.org/articles/\${topic.id}"
                            }
                          }
                        \`}
                      </script>
                    </Helmet>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 bg-brand-grey/25 px-3.5 py-1.5 rounded-lg border border-brand-grey">`;

if (content.includes(targetSchemaLoc)) {
  content = content.replace(targetSchemaLoc, replacementSchemaLoc);
}

// 5. Add loading="lazy" and alt attributes to images inside TopicLibrary if there are any.
// Actually, TopicLibrary doesn't have <img> directly in the article view, it just renders text from the topics array.
// But wait, the topics.ts has imageUrl. Does TopicLibrary render it?
// Let's check if there is an img tag.
// If it does, we'll patch it.

fs.writeFileSync(file, content);
console.log("Patched TopicLibrary.tsx");
