import fs from 'fs';

let p = 'src/context/AppContext.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/await fetch\(\\\`\/api\/children\/\$\{childId\}\\\`, \{/, "await fetch(`/api/children/${childId}?familyId=${parentProfile?.familyId || 'fam_1'}`, {");

fs.writeFileSync(p, c);
console.log("Patched delete fetch URL");

p = 'server.ts';
c = fs.readFileSync(p, 'utf8');

const deleteApiOld = `  app.delete('/api/children/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    console.log('[CHILD_DELETE_START]', { id });

    const index = dbChildren.findIndex((c) => c.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'O‘chirilayotgan farzand topilmadi' });
    }

    const targetChild = dbChildren[index];
    const familyId = targetChild.familyId;

    // Safe Cascade: detach or remove all connected devices belonging to this child`;

const deleteApiNew = `  app.delete('/api/children/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const reqFamilyId = (req.query.familyId as string) || 'fam_1';
    console.log('[CHILD_DELETE_START]', { id, reqFamilyId });

    const index = dbChildren.findIndex((c) => c.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'O‘chirilayotgan farzand topilmadi' });
    }

    const targetChild = dbChildren[index];
    
    // Auth Check
    if (targetChild.familyId !== reqFamilyId) {
      return res.status(403).json({ success: false, message: 'Forbidden. Siz bu farzandni o\\'chira olmaysiz.' });
    }

    const familyId = targetChild.familyId;

    // Safe Cascade: detach or remove all connected devices belonging to this child`;

c = c.replace(deleteApiOld, deleteApiNew);

fs.writeFileSync(p, c);
console.log("Patched server delete API");
