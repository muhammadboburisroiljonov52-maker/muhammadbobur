import fs from 'fs';
const p = 'src/components/parent/ParentPortalLayout.tsx';
let c = fs.readFileSync(p, 'utf8');

const wrongOnClick = `onClick={() => {
                      if (item.id === 'ai-insights' && parentProfile?.subscription?.plan !== 'PRO' && parentProfile?.subscription?.plan !== 'PRO_MAX') {
                        openUpgradeModal('AI Ota-Ona Tahlili (PRO)');
                        return;
                      }
                      if (item.id === 'future-lab' && parentProfile?.subscription?.plan !== 'PRO_MAX') {
                        openUpgradeModal('Future Lab (PRO MAX)');
                        return;
                      }
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}`;
                    
const rightOnClick = `onClick={() => {
                      setActiveChild(c.id);
                      setChildDropdownOpen(false);
                    }}`;

// Replace specifically the one right after key={c.id}
const regex = /key=\{c\.id\}\s+onClick=\{\(\) => \{[\s\S]*?setMobileMenuOpen\(false\);\n\s*\}\}/;
c = c.replace(regex, 'key={c.id}\n                    ' + rightOnClick);

fs.writeFileSync(p, c);
console.log("Fixed child onClick");
