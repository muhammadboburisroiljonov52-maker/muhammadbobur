import fs from 'fs';

const p = 'src/components/parent/ParentChildrenManager.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/                  type="submit"\n                  className="flex-1/g, '                  type="submit"\n                  disabled={isSubmitting}\n                  className="flex-1');
c = c.replace(/>\n                  Qo‘shish\n                <\/button>/g, ">\n                  {isSubmitting ? 'Qo‘shilmoqda...' : 'Qo‘shish'}\n                </button>");
c = c.replace(/>\n                  Saqlash\n                <\/button>/g, ">\n                  {isSubmitting ? 'Saqlanmoqda...' : 'Saqlash'}\n                </button>");

fs.writeFileSync(p, c);
console.log("Patched buttons");
