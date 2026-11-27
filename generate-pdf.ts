import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

function generatePDF() {
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 60, bottom: 60, left: 60, right: 60 },
    bufferPages: true
  });

  const outputDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }
  const outputPath = path.join(outputDir, 'Retirement_Tools_Logic.pdf');
  const stream = fs.createWriteStream(outputPath);
  doc.pipe(stream);

  // Colors
  const primaryColor = '#0F7ECB'; // Brand Blue
  const secondaryColor = '#4CAF50'; // Accent Green
  const textColor = '#2D3748'; // Slate Dark Gray
  const lightTextColor = '#718096'; // Muted Gray
  const borderLight = '#E2E8F0'; // Light Gray border
  const accentYellow = '#BCCA4B'; // Lime accent

  // ----------------------------------------------------
  // COVER PAGE
  // ----------------------------------------------------
  doc.rect(0, 0, doc.page.width, doc.page.height).fill('#F7FAFC');

  // Decorative border on the left
  doc.rect(0, 0, 15, doc.page.height).fill(primaryColor);
  doc.rect(15, 0, 5, doc.page.height).fill(secondaryColor);

  doc.fillColor(primaryColor);
  doc.font('Helvetica-Bold').fontSize(32);
  doc.text('THE RETIREMENT INSTITUTE', 80, 180, { width: 450 });

  doc.fillColor(textColor);
  doc.font('Helvetica-Bold').fontSize(22);
  doc.text('Underlying Logic & Calculations Manual', 80, 240, { width: 450 });

  doc.rect(80, 280, 200, 4).fill(secondaryColor);

  doc.fillColor(textColor);
  doc.font('Helvetica').fontSize(12).lineGap(6);
  doc.text(
    'A comprehensive technical reference manual covering the mathematical formulas, regulatory rules, logical state flows, and consumer advocacy rationales behind all tools on the platform.',
    80,
    310,
    { width: 430 }
  );

  doc.fillColor(lightTextColor);
  doc.fontSize(10);
  doc.text('Doc Version: 1.2 (June 2026)', 80, 680);
  doc.text('Published by: The Retirement Institute Core Dev Team', 80, 695);
  doc.text('Compliance Standards: CMS-compliant, SEC/IRS Regulated References', 80, 710);

  // ----------------------------------------------------
  // TABLE OF CONTENTS & CONTENT PAGES
  // ----------------------------------------------------
  doc.addPage();

  const writeHeader = (title: string) => {
    doc.fillColor(primaryColor);
    doc.font('Helvetica-Bold').fontSize(18);
    doc.text(title, { lineGap: 10 });
    doc.rect(doc.x, doc.y, doc.page.width - doc.page.margins.left - doc.page.margins.right, 1).fill(borderLight);
    doc.moveDown(1.5);
  };

  const writeSubHeader = (title: string) => {
    doc.fillColor(textColor);
    doc.font('Helvetica-Bold').fontSize(14);
    doc.text(title, { lineGap: 6 });
    doc.moveDown(0.5);
  };

  // Section 1: Introduction
  writeHeader('1. Introduction & Advocacy Philosophy');
  doc.fillColor(textColor);
  doc.font('Helvetica').fontSize(10.5).lineGap(4);
  doc.text(
    'Retirement planning represents a critical phase shift in consumer finance: transitioning from the Accumulation Phase (maximizing savings during working years) to the Decumulation Phase (responsibly spending down assets). This transition is highly complex, governed by multi-variable calculations, strict timelines, tax brackets, and compliance requirements.',
    { width: 475 }
  );
  doc.moveDown(0.8);
  doc.text(
    'The Retirement Institute provides objective, compliant, and consumer-centric education. The tools are designed to filter commercial noise and marketing pressure, helping mature Americans model their options with total transparency.',
    { width: 475 }
  );
  doc.moveDown(1.5);

  // Section 2: Money for Life Planner
  writeHeader('2. Money for Life Planner Logic');
  doc.fillColor(textColor);
  doc.font('Helvetica').fontSize(10.5).lineGap(4);
  doc.text(
    'The Money for Life Planner acts as a diagnostic state machine. It guides users through an assessment of priorities rather than pitching products. The logic flows as follows:',
    { width: 475 }
  );
  doc.moveDown(0.8);

  const writeBullet = (title: string, desc: string) => {
    doc.fillColor(textColor);
    doc.font('Helvetica-Bold').fontSize(10.5);
    doc.text('• ' + title + ': ', { stroke: false, continued: true });
    doc.font('Helvetica').fillColor(textColor);
    doc.text(desc, { lineGap: 4 });
    doc.moveDown(0.4);
  };

  writeBullet('Step 1: Gender & Advisor Persona', 'Determines visual layouts and greeting configuration based on user choice.');
  writeBullet('Step 2: Demographics & Finance', 'Captures current age, target retirement age, current savings, annual additions, and target retirement income.');
  writeBullet('Step 3: Core Category Priority Selection', 'User chooses between four planning areas: Income (lifetime streams), Protection (principal safety), Legacy (probate-free transfers), and Lifestyle (travel & health).');
  writeBullet('Step 4: Target Slogan Mapping', 'Maps category choices to specific, actionable planning goals (e.g. "Avoid stock market losses" -> Protection; "Avoid probate court" -> Legacy).');
  writeBullet('Step 5: Blueprint Generation', 'Compiles selections into a custom blueprint containing personalized strategies: Fixed Index Annuities for guaranteed streams, Living Trusts for legacy, and Tax-efficient withdrawal schedules.');

  doc.addPage();

  // Section 3: Retirement Income Calculator
  writeHeader('3. Retirement Income Calculator Logic');
  doc.fillColor(textColor);
  doc.font('Helvetica').fontSize(10.5).lineGap(4);
  doc.text(
    'This tool uses Time Value of Money (TVM) formulas to project savings growth during working years and project depletion timelines during retirement.',
    { width: 475 }
  );
  doc.moveDown(1);

  writeSubHeader('Mathematical Formulas');
  
  doc.font('Courier').fontSize(11).fillColor('#1A202C');
  doc.text('Accumulation Phase (Future Value of Nest Egg):', { lineGap: 6 });
  doc.text('FV = PV * (1 + r)^n + PMT * [((1 + r)^n - 1) / r]', { indent: 20, lineGap: 8 });

  doc.font('Helvetica').fontSize(10.5).fillColor(textColor);
  doc.text('Where:', { indent: 10, lineGap: 4 });
  doc.text('• PV = Current Savings amount ($)', { indent: 20, lineGap: 3 });
  doc.text('• r = Annual Return Target (divided by 100) (%)', { indent: 20, lineGap: 3 });
  doc.text('• n = Accumulation Years (Retirement Age - Current Age)', { indent: 20, lineGap: 3 });
  doc.text('• PMT = Annual Savings Addition ($)', { indent: 20, lineGap: 8 });

  doc.font('Courier').fontSize(11).fillColor('#1A202C');
  doc.text('Decumulation Phase (Depletion Iteration):', { lineGap: 6 });
  doc.text('Balance_t = (Balance_{t-1} - AnnualSpending) * (1 + r_retirement)', { indent: 20, lineGap: 8 });

  doc.font('Helvetica').fontSize(10.5).fillColor(textColor);
  doc.text(
    'The depletion logic runs a loop from the target retirement age up to age 100. If the balance falls to or below zero, the depletion age is recorded. The system flags warnings if depletion occurs before age 90, suggesting remediation plans (e.g. higher savings additions, delaying retirement, or lowering target spending).',
    { width: 475 }
  );
  doc.moveDown(1.5);

  // Section 4: Required Minimum Distribution (RMD) Calculator
  writeHeader('4. Required Minimum Distribution (RMD) Calculator');
  doc.fillColor(textColor);
  doc.font('Helvetica').fontSize(10.5).lineGap(4);
  doc.text(
    'RMD calculations are governed strictly by the Internal Revenue Service (IRS) regulations, revised under SECURE Act 2.0. The calculator determines the mandatory distribution amount based on age and account balance to prevent IRS penalties.',
    { width: 475 }
  );
  doc.moveDown(0.8);

  writeSubHeader('IRS Life Expectancy Factor (Table III - Uniform Lifetime Table)');
  doc.text(
    'The RMD formula divides the traditional pre-tax retirement account balance (as of December 31 of the prior year) by the IRS distribution period factor:',
    { width: 475 }
  );
  doc.moveDown(0.5);

  doc.font('Courier').fontSize(11).fillColor('#1A202C');
  doc.text('RMD = Account Balance / IRS Distribution Period', { indent: 20, lineGap: 8 });

  doc.font('Helvetica').fontSize(10.5).fillColor(textColor);
  doc.text('Key IRS Table III Distribution Factors used in code:', { lineGap: 4 });
  doc.text('• Age 73: 26.5  (Mandatory withdrawal rate: ~3.77%)', { indent: 20, lineGap: 3 });
  doc.text('• Age 74: 25.5  (Mandatory withdrawal rate: ~3.92%)', { indent: 20, lineGap: 3 });
  doc.text('• Age 75: 24.6  (Mandatory withdrawal rate: ~4.07%)', { indent: 20, lineGap: 3 });
  doc.text('• Age 80: 20.2  (Mandatory withdrawal rate: ~4.95%)', { indent: 20, lineGap: 3 });
  doc.text('• Age 85: 16.0  (Mandatory withdrawal rate: ~6.25%)', { indent: 20, lineGap: 3 });
  doc.text('• Age 90: 12.2  (Mandatory withdrawal rate: ~8.20%)', { indent: 20, lineGap: 6 });

  doc.text(
    'Advocacy Rationale: Failure to take the RMD results in an IRS penalty (historically 50%, now 25% under SECURE Act 2.0, reduced to 10% if corrected within the correction window).',
    { width: 475 }
  );

  doc.addPage();

  // Section 5: Medicare Plan Finder
  writeHeader('5. Medicare Plan Finder Logic');
  doc.fillColor(textColor);
  doc.font('Helvetica').fontSize(10.5).lineGap(4);
  doc.text(
    'Medicare options are highly regulated by the Centers for Medicare & Medicaid Services (CMS). The Medicare Plan Finder guides users to their ideal path based on preferences for network access, premiums, and out-of-pocket exposure.',
    { width: 475 }
  );
  doc.moveDown(1);

  writeSubHeader('Medicare Structure & Decision Matrix');
  writeBullet('Part A (Hospital Coverage)', 'Usually premium-free if the user or spouse has 40 quarters of Medicare-taxed employment in the US. Covers hospital inpatient care.');
  writeBullet('Part B (Medical Coverage)', 'Covers outpatient care, doctor visits, and preventative services. Has a monthly premium ($185.00/month baseline in 2026, subject to IRMAA high-income surcharges) and covers 80% of costs after deductible.');
  writeBullet('Part C (Medicare Advantage)', 'All-in-one private insurance alternative to Original Medicare. HMO/PPO networks apply. Offers lower premiums ($0 option typical) but higher co-pays and restricted networks.');
  writeBullet('Part D (Prescription Drugs)', 'Standalone private plan option for drug coverage.');
  writeBullet('Medigap (Medicare Supplement)', 'Private policies (e.g., Plan G, Plan N) that cover the 20% co-insurance gap of Part B. Offers total network freedom with no doctor pre-approvals.');

  writeSubHeader('Recommended Recommendation Flow');
  doc.text(
    '• Original Medicare + Medigap Plan G + Part D: Recommended if the user values doctor choice, network freedom, and predictable fixed costs, and is willing to pay a monthly supplement premium.\n' +
    '• Medicare Advantage (Part C): Recommended if the user prefers lower monthly premiums and is comfortable using regional HMO/PPO networks and obtaining pre-authorizations for care.',
    { indent: 10, lineGap: 4, width: 465 }
  );
  doc.moveDown(1.5);

  // Section 6: Annuity Estimator
  writeHeader('6. Annuity Estimator Logic');
  doc.fillColor(textColor);
  doc.font('Helvetica').fontSize(10.5).lineGap(4);
  doc.text(
    'Annuities act as private pensions, converting a lump-sum premium into guaranteed lifetime payments. The calculation uses actuarial life expectancies and internal interest rates.',
    { width: 475 }
  );
  doc.moveDown(1);

  writeSubHeader('Calculation Formula (Immediate Annuity SPIA Payout)');
  doc.font('Courier').fontSize(11).fillColor('#1A202C');
  doc.text('PMT_monthly = (PV * (r / 12)) / [1 - (1 + r / 12)^(-m)]', { indent: 20, lineGap: 8 });

  doc.font('Helvetica').fontSize(10.5).fillColor(textColor);
  doc.text('Where:', { indent: 10, lineGap: 4 });
  doc.text('• PV = Principal Investment ($)', { indent: 20, lineGap: 3 });
  doc.text('• r = Annuity Crediting / Interest Rate (%)', { indent: 20, lineGap: 3 });
  doc.text('• m = Total monthly payments expected based on standard mortality life expectancy (Annuity 2000 Table).', { indent: 20, lineGap: 8 });

  doc.text(
    'Advocacy Rationale: With the systemic decline of traditional defined-benefit employer pensions, annuities serve to mitigate "longevity risk" (the risk of running out of money before passing away) by transferring investment risk from the individual to the insurance carrier.',
    { width: 475 }
  );

  // ----------------------------------------------------
  // FOOTER & PAGE NUMBERS (Run on completed buffer pages)
  // ----------------------------------------------------
  const range = doc.bufferedPageRange();
  for (let i = 0; i < range.count; i++) {
    doc.switchToPage(i);

    // Skip footer on cover page
    if (i === 0) continue;

    // Header line
    doc.strokeColor(borderLight).lineWidth(1);
    doc.moveTo(60, 45).lineTo(doc.page.width - 60, 45).stroke();

    doc.fillColor(lightTextColor);
    doc.fontSize(8);
    doc.text('The Retirement Institute | Tools Logic & Formulas Manual', 60, 32);

    // Footer line
    doc.strokeColor(borderLight).lineWidth(1);
    doc.moveTo(60, doc.page.height - 45).lineTo(doc.page.width - 60, doc.page.height - 45).stroke();

    doc.text('Page ' + (i + 1) + ' of ' + range.count, doc.page.width - 120, doc.page.height - 35, { align: 'right', width: 60 });
    doc.text('CONFIDENTIAL - FOR INTERNAL & CLIENT USE ONLY', 60, doc.page.height - 35);
  }

  doc.end();

  stream.on('finish', () => {
    console.log('PDF Generated successfully at: ' + outputPath);
  });
}

generatePDF();
