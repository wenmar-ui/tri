const fs = require('fs');

const portals = [
  'src/components/MedicarePortal.tsx',
  'src/components/AnnuitiesPortal.tsx',
  'src/components/TrustPortal.tsx',
  'src/components/TaxesPortal.tsx',
  'src/components/MagazineReader.tsx',
  'src/components/TopicLibrary.tsx',
  'src/components/PlanningToolsPortal.tsx',
  'src/components/AboutPortal.tsx',
  'src/components/MissionPortal.tsx',
  'src/components/HomePortal.tsx'
];

portals.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // The patch script added: "\nimport { Helmet } from 'react-helmet-async';\n"
    // Let's remove it from where it currently is, and put it at the very top of the file!
    if (content.includes("import { Helmet } from 'react-helmet-async';")) {
      content = content.replace(/\nimport \{ Helmet \} from 'react-helmet-async';\n/, '\n');
      
      // Also remove if it was added without a newline prefix
      content = content.replace(/import \{ Helmet \} from 'react-helmet-async';\n/, '');
      
      // Prepend to top
      content = "import { Helmet } from 'react-helmet-async';\n" + content;
      
      fs.writeFileSync(file, content);
      console.log('Fixed', file);
    }
  }
});
