import fs from 'fs';
const p = 'src/components/parent/ParentChildrenManager.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/          setErrorMessage\(errorData\.message \|\| 'Farzand qo‘shishda xatolik yuz berdi\.'\);\n        \}\n      \} catch \{\n        setErrorMessage\(err\.message \|\| 'Farzand qo‘shishda xatolik yuz berdi\.'\);\n      \}\n    \}/g, `          setErrorMessage(errorData.message || 'Farzand qo‘shishda xatolik yuz berdi.');\n        }\n      } catch {\n        setErrorMessage(err.message || 'Farzand qo‘shishda xatolik yuz berdi.');\n      }\n    } finally {\n      setIsSubmitting(false);\n    }`);

fs.writeFileSync(p, c);
console.log("Patched finally");
