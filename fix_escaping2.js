import fs from 'fs';
const p = 'src/components/parent/SubscriptionManager.tsx';
let c = fs.readFileSync(p, 'utf8');

// Just to be absolutely safe, let's remove any remaining backslashes before backticks
c = c.replace(/\\`/g, '`');

fs.writeFileSync(p, c);
console.log("Fixed escaping 2");
