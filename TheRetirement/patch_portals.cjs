const fs = require('fs');

const portals = [
  { file: 'src/components/MedicarePortal.tsx', name: 'Medicare Guide', slug: 'medicare', desc: 'Demystifies Medicare Parts A, B, C, and D, premiums, deductible details, and Advantage vs. Original plan comparisons.' },
  { file: 'src/components/AnnuitiesPortal.tsx', name: 'Annuities & Guaranteed Income', slug: 'annuities', desc: 'Educational comparison of fixed index annuities (FIAs) vs. SPIAs, principal protection, and lifetime income options.' },
  { file: 'src/components/TrustPortal.tsx', name: 'Estate & Living Trusts', slug: 'trust', desc: 'Principles of estate preservation, living trusts vs. probate, private asset transfer corridors, and legacy audits.' },
  { file: 'src/components/TaxesPortal.tsx', name: 'Retirement Tax Planning', slug: 'taxes', desc: 'Strategic Roth conversions, Required Minimum Distributions (RMDs) formulas, and tax-bracket minimization.' },
  { file: 'src/components/MagazineReader.tsx', name: 'TRI Monthly Magazine', slug: 'magazine', desc: 'Ad-free digital print magazine reader covering health, lifestyle, and financial guides.' },
  { file: 'src/components/TopicLibrary.tsx', name: 'Educational Resource Library', slug: 'articles', desc: 'Directory of all published senior retirement columns, check-lists, and articles.' },
  { file: 'src/components/PlanningToolsPortal.tsx', name: 'Planning Tools & Calculators', slug: 'planning-tools', desc: 'Interactive calculators for nest egg depletion, RMD estimation, and annuity payout analysis.' },
  { file: 'src/components/AboutPortal.tsx', name: 'About Dennis M. Postema', slug: 'about', desc: 'Background on the RFC®, bestselling author, and founder of The Retirement Institute.' },
  { file: 'src/components/MissionPortal.tsx', name: 'Mission & Charter', slug: 'mission', desc: 'Objective standards and compliance oversight guidelines.' },
  { file: 'src/components/HomePortal.tsx', name: 'The Retirement Institute', slug: '', desc: 'Independent, unbiased consumer education, guides, and resources on Medicare, annuities, estate planning, and tax minimization for mature Americans.' },
  { file: 'src/components/LegalPortal.tsx', name: 'Legal Information', slug: 'privacy', desc: 'Privacy, Terms, and Disclaimer information.' }
];

portals.forEach(p => {
  if (!fs.existsSync(p.file)) return;
  let content = fs.readFileSync(p.file, 'utf8');
  
  if (content.includes('react-helmet-async')) return; // Already patched
  
  // Find where imports end
  const importEndIndex = content.lastIndexOf('import ');
  let endOfImports = content.indexOf('\n', importEndIndex);
  if (endOfImports === -1) endOfImports = content.length;

  content = content.slice(0, endOfImports) + "\nimport { Helmet } from 'react-helmet-async';\n" + content.slice(endOfImports);
  
  const url = p.slug ? `https://theretirementinstitute.org/${p.slug}` : `https://theretirementinstitute.org/`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": p.name,
    "description": p.desc,
    "url": url
  };
  
  const helmetStr = `
      <Helmet>
        <title>${p.name} | The Retirement Institute</title>
        <meta name="description" content="${p.desc}" />
        <link rel="canonical" href="${url}" />
        <script type="application/ld+json">
          {JSON.stringify(${JSON.stringify(structuredData)})}
        </script>
      </Helmet>`;
      
  const returnMatch = content.match(/return\s*\(\s*<[^>]+>/);
  if (returnMatch) {
    content = content.replace(returnMatch[0], returnMatch[0] + helmetStr);
    fs.writeFileSync(p.file, content);
    console.log(`Patched ${p.file}`);
  } else {
    console.log(`Could not patch ${p.file} - 'return (' not found`);
  }
});
