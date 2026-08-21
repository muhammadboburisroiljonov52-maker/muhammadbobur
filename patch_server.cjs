const fs = require('fs');

let code = fs.readFileSync('server.ts', 'utf8');

// 1. Make Admin Users dynamic
if (!code.includes('const dbAdminUsers')) {
  code = code.replace(
    /app\.get\('\/api\/admin\/users',\s*\(req: Request, res: Response\) => \{/,
    `let dbAdminUsers = [
        { id: '1', name: 'Anvar Tursunov', role: 'PARENT', email: 'anvar.ota@gmail.com', status: 'ACTIVE', joinedAt: '2025-10-12' },
        { id: '2', name: 'Azizbek (O\\'g\\'il)', role: 'CHILD', email: 'azizbek_gamer@gmail.com', status: 'WARNING', joinedAt: '2025-10-12' },
        { id: '3', name: 'Nodira Valiyeva', role: 'PARENT', email: 'nodira.ona@mail.ru', status: 'ACTIVE', joinedAt: '2025-11-05' },
        { id: '4', name: 'Otabek (O\\'g\\'il)', role: 'CHILD', email: 'ota123@gmail.com', status: 'BLOCKED', joinedAt: '2025-11-05' },
        { id: '5', name: 'Bobur Administrator', role: 'ADMIN', email: 'admin@yoshavlod.uz', status: 'ACTIVE', joinedAt: '2025-01-01' }
      ];

  app.get('/api/admin/users', (req: Request, res: Response) => {`
  );

  code = code.replace(
    /res\.json\(\{\s*success: true,\s*data: \[\s*\{ id: '1'.*?\}\s*\]\s*\}\);/s,
    `res.json({ success: true, data: dbAdminUsers });`
  );

  code = code.replace(
    /app\.put\('\/api\/admin\/users\/:userId\/status',\s*\(req: Request, res: Response\) => \{[\s\S]*?\}\);/,
    `app.put('/api/admin/users/:userId/status', (req: Request, res: Response) => {
    const { status } = req.body;
    const userId = req.params.userId;
    const userIndex = dbAdminUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      dbAdminUsers[userIndex].status = status;
    }
    res.json({
      success: true,
      data: { id: userId, status }
    });
  });`
  );
}

// 2. Patch Parent Chat to use Response Schema
code = code.replace(
    /const response = await client\.models\.generateContent\(\{[\s\S]*?model: 'gemini-2\.5-flash',[\s\S]*?contents: prompt,[\s\S]*?config: \{[\s\S]*?systemInstruction,[\s\S]*?temperature: 0\.6,[\s\S]*?\},[\s\S]*?\}\);\s*res\.json\(\{ reply: response\.text \|\| 'Savolingiz bo‘yicha ma’lumot tayyorlandi\.' \}\);/g,
    `const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction + "\\nIltimos javobni JSON formatda qaytaring. 'reply' nomli maydonda faqat sening matning bo'lsin.",
          temperature: 0.6,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: { reply: { type: "STRING" } },
            required: ["reply"]
          }
        },
      });
      let replyText = 'Savolingiz bo‘yicha ma’lumot tayyorlandi.';
      if (response.text) {
        try {
          const parsed = JSON.parse(response.text);
          replyText = parsed.reply || replyText;
        } catch(e) {
          replyText = response.text;
        }
      }
      res.json({ reply: replyText });`
);

// 3. Patch Parent Insights to use Response Schema
code = code.replace(
    /const response = await client\.models\.generateContent\(\{[\s\S]*?model: 'gemini-2\.5-flash',[\s\S]*?contents: prompt,[\s\S]*?config: \{[\s\S]*?systemInstruction,[\s\S]*?temperature: 0\.5,[\s\S]*?\},[\s\S]*?\}\);\s*res\.json\(\{ insights: response\.text \}\);/g,
    `const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction + "\\nJavobni quyidagi JSON formatida qat'iy qaytaring: { summary: '...', positiveProgress: ['...'], focusAreas: ['...'], recommendations: ['...'] }",
          temperature: 0.5,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              summary: { type: "STRING" },
              positiveProgress: { type: "ARRAY", items: { type: "STRING" } },
              focusAreas: { type: "ARRAY", items: { type: "STRING" } },
              recommendations: { type: "ARRAY", items: { type: "STRING" } }
            },
            required: ["summary", "positiveProgress", "focusAreas", "recommendations"]
          }
        },
      });
      let insightsData = {
        summary: "Kechirasiz, tahlil qilishda xatolik yuz berdi.",
        positiveProgress: [],
        focusAreas: [],
        recommendations: []
      };
      if (response.text) {
        try {
          insightsData = JSON.parse(response.text);
        } catch(e) {}
      }
      res.json({ insights: insightsData });`
);


// 4. Patch Startup Generator to use Response Schema
code = code.replace(
    /const response = await client\.models\.generateContent\(\{[\s\S]*?model: 'gemini-2\.5-flash',[\s\S]*?contents: prompt,[\s\S]*?config: \{[\s\S]*?systemInstruction,[\s\S]*?temperature: 0\.8,[\s\S]*?\},[\s\S]*?\}\);\s*res\.json\(\{ startup: response\.text \}\);/g,
    `const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction + "\\nJavob qat'iy ushbu JSON formatda bo'lsin: { title, tagline, problem, solution, targetAudience, businessModel, mvpSteps: [], pitchDeckOutline: [] }",
          temperature: 0.8,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              tagline: { type: "STRING" },
              problem: { type: "STRING" },
              solution: { type: "STRING" },
              targetAudience: { type: "STRING" },
              businessModel: { type: "STRING" },
              mvpSteps: { type: "ARRAY", items: { type: "STRING" } },
              pitchDeckOutline: { type: "ARRAY", items: { type: "STRING" } }
            },
            required: ["title", "tagline", "problem", "solution", "targetAudience", "businessModel", "mvpSteps", "pitchDeckOutline"]
          }
        },
      });
      let startupData = {
        title: "Kechirasiz xatolik yuz berdi",
        tagline: "", problem: "", solution: "", targetAudience: "", businessModel: "", mvpSteps: [], pitchDeckOutline: []
      };
      if (response.text) {
        try {
          startupData = JSON.parse(response.text);
        } catch(e) {}
      }
      res.json({ startup: startupData });`
);


// 5. Patch Quiz Tutor to use Response Schema
code = code.replace(
    /const response = await client\.models\.generateContent\(\{[\s\S]*?model: 'gemini-2\.5-flash',[\s\S]*?contents: prompt,[\s\S]*?config: \{[\s\S]*?systemInstruction: 'Siz mehribon va o‘ta bilimli o‘qituvchisiz\. O‘zbek tilida sodda va rag‘batlantiruvchi tushuntiring\.',[\s\S]*?\},[\s\S]*?\}\);\s*res\.json\(\{ explanation: response\.text \}\);/g,
    `const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: 'Siz mehribon va o‘ta bilimli o‘qituvchisiz. O‘zbek tilida sodda va rag‘batlantiruvchi tushuntiring.\\nJavobni JSON shaklida qaytaring, { "explanation": "..." }',
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: { explanation: { type: "STRING" } },
            required: ["explanation"]
          }
        },
      });
      let expText = "Tushuntirish shakllantirishda xatolik yuz berdi.";
      if (response.text) {
        try {
          expText = JSON.parse(response.text).explanation || response.text;
        } catch (e) {
          expText = response.text;
        }
      }
      res.json({ explanation: expText });`
);

fs.writeFileSync('server.ts', code);
console.log('All backend and AI routes patched for structured output!');
