import fs from 'fs';
let p = 'src/components/parent/ParentPortalLayout.tsx';
let c = fs.readFileSync(p, 'utf8');
c = c.replace(/setActiveChild\(c.id\)/g, "setActiveChildId(c.id)");
fs.writeFileSync(p, c);
console.log("Fixed setActiveChildId");
