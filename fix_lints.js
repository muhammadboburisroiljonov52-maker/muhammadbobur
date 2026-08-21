import fs from 'fs';

// 1. ParentPortalLayout
let p = 'src/components/parent/ParentPortalLayout.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/import\s*\{\s*Lock,\s*useApp\s*\}\s*from\s*'..\/..\/context\/AppContext';/g, "import { useApp } from '../../context/AppContext';");
if (!c.includes("Lock,")) {
  c = c.replace("import {\n  LayoutDashboard,", "import {\n  Lock,\n  LayoutDashboard,");
}

// 2. ParentDashboard
let p2 = 'src/components/parent/ParentDashboard.tsx';
let c2 = fs.readFileSync(p2, 'utf8');
if (!c2.includes("Zap,")) {
  c2 = c2.replace("import {\n  Shield,", "import {\n  Zap,\n  Shield,");
}
fs.writeFileSync(p2, c2);

fs.writeFileSync(p, c);
console.log("Fixed Lock and Zap imports");
