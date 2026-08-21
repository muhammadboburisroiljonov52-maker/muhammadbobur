import fs from 'fs';

const p = 'src/components/parent/ParentChildrenManager.tsx';
let c = fs.readFileSync(p, 'utf8');

const importAdd = `import { Trash2, UserPlus, Settings, Smartphone, Trophy, X, AlertTriangle } from 'lucide-react';`;
c = c.replace(/import \{.*?\} from 'lucide-react';/, importAdd);

const stateAdd = `
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [childToDelete, setChildToDelete] = useState<{id: string, name: string} | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
`;
c = c.replace(/  const \[isSubmitting, setIsSubmitting\] = useState\(false\);\n  const \[errorMessage, setErrorMessage\] = useState<string \| null>\(null\);/, stateAdd);

const handlerOld = `  const handleDeleteChild = async (id: string, name: string) => {
    if (confirm(\`Haqiqatan ham "\${name}" profilini o‘chirmoqchimisiz? Unga ulangan barcha qurilmalar ham xavfsiz uziladi.\`)) {
      try {
        await deleteChild(id);
        addAuditLog('CHILD_DELETED', \`Farzand profili o‘chirildi: \${name}\`, 'WARNING');
        addNotification('Profil o‘chirildi', \`\${name} hisobi va uning barcha qurilmalari tizimdan chiqarildi.\`, 'WARNING');
      } catch (err: any) {
        addNotification('Xatolik', 'Farzandni o‘chirishda xatolik yuz berdi.', 'WARNING');
      }
    }
  };`;

const handlerNew = `  const handleDeleteChild = (id: string, name: string) => {
    setChildToDelete({ id, name });
    setDeleteModalOpen(true);
  };

  const confirmDeleteChild = async () => {
    if (!childToDelete || isDeleting) return;
    setIsDeleting(true);
    try {
      await deleteChild(childToDelete.id);
      addAuditLog('CHILD_DELETED', \`Farzand profili o‘chirildi: \${childToDelete.name}\`, 'WARNING');
      addNotification('Profil o‘chirildi', \`\${childToDelete.name} hisobi va uning barcha qurilmalari tizimdan chiqarildi.\`, 'WARNING');
      setDeleteModalOpen(false);
      setChildToDelete(null);
    } catch (err: any) {
      addNotification('Xatolik', err.message || 'Farzandni o‘chirishda xatolik yuz berdi.', 'WARNING');
    } finally {
      setIsDeleting(false);
    }
  };`;

c = c.replace(handlerOld, handlerNew);

const modalUI = `
      {/* Delete Confirmation Modal */}
      {deleteModalOpen && childToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => !isDeleting && setDeleteModalOpen(false)} />
          <div className="relative w-full max-w-sm bg-[#0D1428] border border-slate-800 rounded-3xl p-6 shadow-2xl">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500 mb-2">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Farzandni o‘chirish</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Haqiqatan ham <strong className="text-white">"{childToDelete.name}"</strong> profilini o‘chirmoqchimisiz? Unga ulangan barcha qurilmalar ham xavfsiz uziladi va bu amalni bekor qilib bo‘lmaydi.
              </p>
              <div className="flex items-center w-full gap-3 pt-4">
                <button
                  disabled={isDeleting}
                  onClick={() => setDeleteModalOpen(false)}
                  className="flex-1 py-3 rounded-xl font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 transition"
                >
                  Bekor qilish
                </button>
                <button
                  disabled={isDeleting}
                  onClick={confirmDeleteChild}
                  className="flex-1 py-3 rounded-xl font-bold text-white bg-rose-600 hover:bg-rose-500 transition disabled:opacity-50"
                >
                  {isDeleting ? 'O‘chirilmoqda...' : 'O‘chirish'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};`;

c = c.replace(/    <\/div>\n  \);\n};\n?/g, modalUI);

// Fix add modal disabled states
c = c.replace(/<button\n                  type="submit"\n                  disabled=\{!newName\.trim\(\)\}/g, `<button\n                  type="submit"\n                  disabled={!newName.trim() || isSubmitting}`);

fs.writeFileSync(p, c);
console.log("Patched UI modals");
