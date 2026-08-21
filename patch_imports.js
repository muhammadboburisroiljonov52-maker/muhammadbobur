import fs from 'fs';
const p = 'src/components/parent/ParentChildrenManager.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/} from 'lucide-react';/, "  AlertTriangle,\n} from 'lucide-react';");
fs.writeFileSync(p, c);
