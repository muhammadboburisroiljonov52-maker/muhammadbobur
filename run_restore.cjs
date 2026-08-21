const fs = require('fs');

let code = fs.readFileSync('server.ts', 'utf8');

// Find where /api/ai/mentor ends and vite middleware begins
const mentorIndex = code.indexOf("app.post('/api/ai/mentor'");
const viteIndex = code.indexOf("// Vite middleware for development");

if (mentorIndex !== -1 && viteIndex !== -1) {
  // we want to inject missingRoutes right before viteIndex
  const missingRoutesCode = fs.readFileSync('restore_routes.ts', 'utf8');
  // Strip out import { Request, Response } from 'express';
  const cleanRoutes = missingRoutesCode.replace("import { Request, Response } from 'express';", "");
  
  const newCode = code.slice(0, viteIndex) + cleanRoutes + "\n  " + code.slice(viteIndex);
  fs.writeFileSync('server.ts', newCode);
  console.log("Restoration successful.");
} else {
  console.log("Could not find insertion points.", mentorIndex, viteIndex);
}
