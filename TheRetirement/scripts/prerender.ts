import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { topics } from '../src/data/topics.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');

interface RouteConfig {
  path: string;
  title: string;
  description: string;
  contentHtml: string;
  jsonLd: object[];
}

const PAGE_METADATA: Record<string, { title: string; description: string }> = {
  home: {
    title: "The Retirement Institute | Consumer Retirement Education & Advocacy",
    description: "Independent, unbiased education and resources on Medicare, annuities, estate planning, and tax minimization for mature Americans. Empowering retirees with clarity."
  },
  medicare: {
    title: "Medicare Guide & Education | The Retirement Institute",
    description: "Demystifying Medicare Parts A, B, C, and D for mature Americans. Get objective comparison tools, cost updates, and coverage guides without sales pressure."
  },
  annuities: {
    title: "Annuity Alternatives & Guaranteed Income | The Retirement Institute",
    description: "Learn about fixed index annuities, principal protection, and guaranteed lifetime income options. Cut through high-pressure sales pitches with objective facts."
  },
  trust: {
    title: "Living Trusts & Estate Preservation | The Retirement Institute",
    description: "Avoid lengthy probate court and protect family wealth. Explore revocable living trusts, legacy planning principles, and private asset transfer corridors."
  },
  taxes: {
    title: "Retirement Tax Planning & RMD Mitigation | The Retirement Institute",
    description: "Minimize your lifetime retirement tax burden. Master the Roth conversion window, provisional income limits, and Required Minimum Distributions (RMDs)."
  },
  magazine: {
    title: "TRI Monthly Digital Magazine | The Retirement Institute",
    description: "Browse the digital archive of The Retirement Institute's ad-free print magazine. Access monthly columns and health, travel, and financial guides."
  },
  articles: {
    title: "Educational Resource Library | The Retirement Institute",
    description: "Explore the TRI archive of comprehensive, ad-free retirement columns, guides, checklists, and reports written by senior retirement advocates."
  },
  'planning-tools': {
    title: "Retirement Planning Calculators | The Retirement Institute",
    description: "Calculate your nest egg, estimate Required Minimum Distributions (RMDs), analyze lifetime annuities, and find CMS-compliant Medicare options."
  },
  about: {
    title: "Meet Dennis M. Postema | Founder of The Retirement Institute",
    description: "Dennis M. Postema is an RFC®, bestselling author, and advocate. Learn about his mission to provide independent, ad-free retirement education for seniors."
  },
  mission: {
    title: "Our Mission & Educational Standards | The Retirement Institute",
    description: "Discover TRI's founding charter: to shield mature Americans from commercial noise and clarify complex healthcare, tax, and estate regulations."
  },
  privacy: {
    title: "Privacy Policy | The Retirement Institute",
    description: "Read our privacy policy to understand how we collect, protect, and use personal information."
  },
  terms: {
    title: "Terms & Conditions | The Retirement Institute",
    description: "Read the terms and conditions governing the use of our services."
  },
  disclaimer: {
    title: "Website Disclaimer | The Retirement Institute",
    description: "Read our general disclaimer regarding educational information, results, and professional advice."
  }
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "The Retirement Institute",
  "url": "https://theretirementinstitute.org",
  "logo": "https://theretirementinstitute.org/favicon.png",
  "description": "Independent, unbiased education and resources on Medicare, annuities, estate planning, and tax minimization for mature Americans.",
  "founder": {
    "@type": "Person",
    "name": "Dennis M. Postema",
    "url": "https://dennispostema.com"
  }
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Dennis M. Postema",
  "url": "https://dennispostema.com",
  "jobTitle": "Registered Financial Consultant",
  "worksFor": {
    "@type": "Organization",
    "name": "The Retirement Institute"
  },
  "sameAs": [
    "https://www.linkedin.com/in/dennispostema"
  ]
};

async function prerender() {
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error('Error: dist/index.html not found. Run `vite build` first.');
    process.exit(1);
  }

  const template = fs.readFileSync(indexHtmlPath, 'utf8');

  const routes: RouteConfig[] = [
    {
      path: '/',
      title: PAGE_METADATA.home.title,
      description: PAGE_METADATA.home.description,
      jsonLd: [orgSchema],
      contentHtml: `
        <header>
          <h1>The Retirement Institute</h1>
          <p>Independent, unbiased consumer education, guides, and resources on Medicare, annuities, estate planning, and tax minimization for mature Americans.</p>
        </header>
        <main>
          <section>
            <h2>Demystifying Senior Healthcare & Wealth Preservation</h2>
            <p>We cut through commercial noise and high-pressure sales pitches to deliver clear, honest, and CMS-compliant educational resources.</p>
          </section>
        </main>
      `
    },
    {
      path: '/medicare',
      title: PAGE_METADATA.medicare.title,
      description: PAGE_METADATA.medicare.description,
      jsonLd: [orgSchema],
      contentHtml: `
        <main>
          <h1>Demystifying Medicare for Mature Americans</h1>
          <p>Medicare Part B standard monthly premium is $202.90 in 2026, with an annual deductible of $283. Out-of-pocket prescription drug spending under Part D is capped at $2,100.</p>
          <h2>Medicare Part A, B, C, & D Breakdown</h2>
          <p>Learn the exact differences between Original Medicare and Medicare Advantage, network rules, penalty timelines, and drug coverage options.</p>
        </main>
      `
    },
    {
      path: '/annuities',
      title: PAGE_METADATA.annuities.title,
      description: PAGE_METADATA.annuities.description,
      jsonLd: [orgSchema],
      contentHtml: `
        <main>
          <h1>Secure Your Lifetime Pension Alternative</h1>
          <p>Fixed index annuities (FIAs) and single premium immediate annuities (SPIAs) provide principal protection and guaranteed lifetime income options.</p>
          <h2>Annuities vs. CDs & Market Volatility</h2>
          <p>Understand guaranteed payout rates, surrender periods, rider options, and financial strength ratings before purchasing.</p>
        </main>
      `
    },
    {
      path: '/trust',
      title: PAGE_METADATA.trust.title,
      description: PAGE_METADATA.trust.description,
      jsonLd: [orgSchema],
      contentHtml: `
        <main>
          <h1>Keep Your Estate Out of Probate Court</h1>
          <p>Revocable living trusts shield family assets, maintain privacy, avoid costly probate delays, and plan for incapacity.</p>
        </main>
      `
    },
    {
      path: '/taxes',
      title: PAGE_METADATA.taxes.title,
      description: PAGE_METADATA.taxes.description,
      jsonLd: [orgSchema],
      contentHtml: `
        <main>
          <h1>Minimize Your Retirement Tax Burden</h1>
          <p>Learn how to manage Required Minimum Distributions (RMDs), execute tax-efficient Roth conversions, and leverage the $6,000 senior tax deduction through 2028.</p>
        </main>
      `
    },
    {
      path: '/magazine',
      title: PAGE_METADATA.magazine.title,
      description: PAGE_METADATA.magazine.description,
      jsonLd: [orgSchema],
      contentHtml: `
        <main>
          <h1>TRI Monthly Digital & Print Magazine</h1>
          <p>Ad-free publication delivering honest explanations of federal benefits, tax rules, estate preservation, and healthy living.</p>
        </main>
      `
    },
    {
      path: '/articles',
      title: PAGE_METADATA.articles.title,
      description: PAGE_METADATA.articles.description,
      jsonLd: [orgSchema],
      contentHtml: `
        <main>
          <h1>Educational Resource Library</h1>
          <p>Browse our complete catalog of ad-free senior retirement columns, check-lists, and research reports.</p>
        </main>
      `
    },
    {
      path: '/planning-tools',
      title: PAGE_METADATA['planning-tools'].title,
      description: PAGE_METADATA['planning-tools'].description,
      jsonLd: [orgSchema],
      contentHtml: `
        <main>
          <h1>Retirement Planning Calculators</h1>
          <p>Calculate your nest egg, estimate Required Minimum Distributions (RMDs), analyze lifetime annuities, and compare Medicare costs.</p>
        </main>
      `
    },
    {
      path: '/about',
      title: PAGE_METADATA.about.title,
      description: PAGE_METADATA.about.description,
      jsonLd: [orgSchema, personSchema],
      contentHtml: `
        <main>
          <h1>About Dennis M. Postema</h1>
          <p>Dennis M. Postema, RFC®, is a bestselling author, financial consultant, and founder of The Retirement Institute, dedicated to providing objective, ad-free senior education.</p>
        </main>
      `
    },
    {
      path: '/mission',
      title: PAGE_METADATA.mission.title,
      description: PAGE_METADATA.mission.description,
      jsonLd: [orgSchema],
      contentHtml: `
        <main>
          <h1>Our Mission & Educational Standards</h1>
          <p>Shielding mature Americans from high-pressure marketing noise and providing unbiased clarity on healthcare, taxes, and legacy planning.</p>
        </main>
      `
    },
    {
      path: '/privacy',
      title: PAGE_METADATA.privacy.title,
      description: PAGE_METADATA.privacy.description,
      jsonLd: [orgSchema],
      contentHtml: `<main><h1>Privacy Policy</h1><p>Our commitment to protecting consumer data and privacy.</p></main>`
    },
    {
      path: '/terms',
      title: PAGE_METADATA.terms.title,
      description: PAGE_METADATA.terms.description,
      jsonLd: [orgSchema],
      contentHtml: `<main><h1>Terms & Conditions</h1><p>Terms governing the use of The Retirement Institute web services.</p></main>`
    },
    {
      path: '/disclaimer',
      title: PAGE_METADATA.disclaimer.title,
      description: PAGE_METADATA.disclaimer.description,
      jsonLd: [orgSchema],
      contentHtml: `<main><h1>Website Disclaimer</h1><p>General educational disclaimer regarding insurance, tax, and legal advice.</p></main>`
    }
  ];

  // Add all topics as static routes
  for (const topic of topics) {
    const topicUrl = `https://theretirementinstitute.org/articles/${topic.id}`;
    const firstArt = topic.articles && topic.articles[0];
    const imagePath = firstArt?.imageUrl || '/images/trei_logo.png';
    const imageUrl = `https://theretirementinstitute.org${imagePath}`;

    const blogPostingSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": topic.title,
      "description": topic.description || topic.longDescription,
      "image": imageUrl,
      "datePublished": "2026-05-25",
      "dateModified": "2026-08-12",
      "author": {
        "@type": "Person",
        "name": "Dennis M. Postema",
        "url": "https://dennispostema.com",
        "jobTitle": "Registered Financial Consultant",
        "sameAs": [
          "https://www.linkedin.com/in/dennispostema"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "The Retirement Institute",
        "url": "https://theretirementinstitute.org",
        "logo": {
          "@type": "ImageObject",
          "url": "https://theretirementinstitute.org/favicon.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": topicUrl
      }
    };

    const faqSchema = topic.keyTakeaways && topic.keyTakeaways.length > 0 ? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": topic.keyTakeaways.map((takeaway, idx) => ({
        "@type": "Question",
        "name": `Key Question #${idx + 1} regarding ${topic.title}`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": takeaway
        }
      }))
    } : null;

    const jsonLds = [blogPostingSchema];
    if (faqSchema) jsonLds.push(faqSchema);

    let articleBodyHtml = `<article><h1>${topic.title}</h1><p><strong>Published by Dennis M. Postema</strong></p><p>${topic.longDescription}</p>`;
    
    if (topic.keyTakeaways && topic.keyTakeaways.length > 0) {
      articleBodyHtml += `<h2>Key Takeaways</h2><ul>${topic.keyTakeaways.map(k => `<li>${k}</li>`).join('')}</ul>`;
    }

    if (firstArt) {
      articleBodyHtml += `<h2>${firstArt.title}</h2><p><em>"${firstArt.excerpt}"</em></p><div>${firstArt.content.replace(/\n\n/g, '</p><p>')}</div>`;
    }
    articleBodyHtml += `</article>`;

    routes.push({
      path: `/articles/${topic.id}`,
      title: `${topic.title} | Educational Resource Library`,
      description: topic.description || topic.longDescription,
      jsonLd: jsonLds,
      contentHtml: articleBodyHtml
    });
  }

  console.log(`Pre-rendering ${routes.length} static HTML pages...`);

  for (const r of routes) {
    const canonical = `https://theretirementinstitute.org${r.path === '/' ? '' : r.path}`;
    
    let html = template;

    // Replace Title
    html = html.replace(/<title>.*?<\/title>/gi, `<title>${r.title}</title>`);

    // Build Head additions (Meta, Canonical, JSON-LD)
    let headTags = `
    <meta name="description" content="${r.description.replace(/"/g, '&quot;')}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${r.title.replace(/"/g, '&quot;')}" />
    <meta property="og:description" content="${r.description.replace(/"/g, '&quot;')}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:type" content="${r.path.startsWith('/articles/') ? 'article' : 'website'}" />
    <meta property="og:image" content="https://theretirementinstitute.org/images/trei_logo.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${r.title.replace(/"/g, '&quot;')}" />
    <meta name="twitter:description" content="${r.description.replace(/"/g, '&quot;')}" />
    <meta name="twitter:image" content="https://theretirementinstitute.org/images/trei_logo.png" />
    `;

    for (const schema of r.jsonLd) {
      headTags += `\n    <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
    }

    html = html.replace('</head>', `${headTags}\n  </head>`);

    // Inject raw pre-rendered HTML content into root div
    html = html.replace('<div id="root"></div>', `<div id="root">${r.contentHtml}</div>`);

    // Determine output filename
    let targetFilePath: string;
    if (r.path === '/') {
      targetFilePath = path.resolve(distDir, 'index.html');
    } else {
      const relPath = r.path.startsWith('/') ? r.path.substring(1) : r.path;
      const targetSubDir = path.resolve(distDir, relPath);
      fs.mkdirSync(targetSubDir, { recursive: true });
      targetFilePath = path.resolve(targetSubDir, 'index.html');
    }

    fs.writeFileSync(targetFilePath, html, 'utf8');
    console.log(` Rendered: ${r.path} -> ${path.relative(rootDir, targetFilePath)}`);
  }

  console.log('✅ Static pre-rendering completed successfully!');
}

prerender().catch(err => {
  console.error('Pre-rendering failed:', err);
  process.exit(1);
});
