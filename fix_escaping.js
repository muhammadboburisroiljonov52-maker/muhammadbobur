import fs from 'fs';
const p = 'src/components/parent/SubscriptionManager.tsx';
let c = fs.readFileSync(p, 'utf8');

c = c.replace(/\{\\\`/g, '{`');
c = c.replace(/\\\`\}/g, '`}');
c = c.replace(/\\\$\{/g, '${');
c = c.replace(/\\\`/g, '`');

fs.writeFileSync(p, c);
console.log("Fixed escaping in SubscriptionManager");
