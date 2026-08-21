import fs from 'fs';
const p = 'src/components/parent/ParentChildrenManager.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/            <form onSubmit=\{handleAddChild\} className="space-y-4">/, `            {errorMessage && (
              <div className="p-3 mb-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">
                {errorMessage}
              </div>
            )}
            <form onSubmit={handleAddChild} className="space-y-4">`);

fs.writeFileSync(p, c);
console.log("Patched error UI");
