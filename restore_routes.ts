import { Request, Response } from 'express';

// Reconstruct the missing routes as a string to append to server.ts
const missingRoutes = `
  // ==========================================
  // 5. PARENT AI ASSISTANT API (Family-Scoped)
  // ==========================================
  app.post('/api/ai/parent-chat', async (req: Request, res: Response) => {
    try {
      const { question, childData, telemetryData, conversationHistory, familyId = 'fam_1' } = req.body;
      const client = getGeminiClient();
      
      const child = dbChildren.find((c) => c.name === childData?.name || c.id === childData?.id) || dbChildren[0];
      
      const systemInstruction = \`Siz "YOSH AVLOD v15.0" Ota-Ona AI Maslahatchisisiz (AI Parent Assistant).
Siz ota-onaga farzandining (\${child.name}, \${child.age} yosh, \${child.grade}-sinf) raqamli salomatligi, darslari, o'yin odatlari va tarbiyasi bo'yicha maslahat berasiz.
QOIDALAR:
1. Siz FAQAT shu ota-onaning oilasiga tegishli farzand ma'lumotlariga ruxsat egasiz. Boshqa oila sirlari yoki umumiy anonim shaxslar ma'lumotlarini oshkor qilmang.
2. Hech qachon rasmiy tibbiy yoki psixologik tashxis qo'ymang.
3. Konstruktiv, pedagogik va amaliy yechimlarni tavsiya qiling.
4. Javoblarni chiroyli formatlang.\`;

      const prompt = \`Ota-onaning savoli: "\${question}"
Farzand holati: \${JSON.stringify({ name: child.name, age: child.age, currentLevel: child.currentLevel, streakDays: child.streakDays })}
Bugungi ko'rsatkichlar: \${JSON.stringify(telemetryData || { gaming: '45 min', learning: '60 min' })}
Oldingi suhbat: \${JSON.stringify(conversationHistory || [])}\`;

      if (!client) {
        return res.json({ reply: 'Savolingiz bo‘yicha ma’lumot tayyorlandi (AI o‘chirilgan).' });
      }

      const response = await client.models.generateContent({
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
      res.json({ reply: replyText });
    } catch (err) {
      console.error('Parent Chat Error:', err);
      res.status(500).json({ error: 'AI javob berishda xatolik' });
    }
  });

  app.post('/api/ai/parent-insights', async (req: Request, res: Response) => {
    try {
      const { childData, weeklyStats } = req.body;
      const client = getGeminiClient();
      
      const systemInstruction = \`Siz "YOSH AVLOD" ota-onalar AI tahlilchisisiz.
Siz ota-onaga farzandining (ismi: \${childData?.name || 'Jasur'}, yoshi: \${childData?.age || 14}) ekran vaqti statistikasi asosida xolisona va pedagogik tavsiyalar berasiz.\`;

      const prompt = \`Statistika: \${JSON.stringify(weeklyStats || { gamingMinutes: 340, learningMinutes: 520 })}\`;

      if (!client) {
        return res.json({
          insights: {
            summary: "AI ulanmagan, ammo statistika yaxshi.",
            positiveProgress: ["Darslarni qilyapti"],
            focusAreas: ["Ko'proq kitob o'qish"],
            recommendations: ["Ochiq havoda sayr qilish"]
          }
        });
      }

      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction + "\\nJavobni JSON shaklida qaytaring: { summary, positiveProgress:[], focusAreas:[], recommendations:[] }",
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

      let insightsData = { summary: "Xatolik", positiveProgress: [], focusAreas: [], recommendations: [] };
      if (response.text) {
        try { insightsData = JSON.parse(response.text); } catch(e) {}
      }
      res.json({ insights: insightsData });
    } catch (err) {
      res.status(500).json({ error: 'Insights Error' });
    }
  });

  // ==========================================
  // 6. AUTHENTICATION & PARENT ACCOUNTS
  // ==========================================
  app.post('/api/auth/parent/login', (req: Request, res: Response) => {
    const { emailOrPhone, password } = req.body;
    if (!emailOrPhone || !password) {
      return res.status(400).json({ success: false, message: 'Email va parolni kiriting!' });
    }
    res.json({
      success: true,
      token: 'mock-jwt-token-12345',
      user: {
        id: 'p_123',
        name: 'Anvar Ota',
        email: emailOrPhone.includes('@') ? emailOrPhone : 'anvar.ota@gmail.com',
        role: 'parent',
      },
      familyId: 'fam_1',
    });
  });

  app.post('/api/auth/parent/register', (req: Request, res: Response) => {
    const { fullName, email, phone, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ success: false, message: 'Barcha maydonlarni to‘ldiring!' });
    }
    res.json({
      success: true,
      token: 'mock-jwt-token-new',
      user: { id: 'p_999', name: fullName, email, role: 'parent' },
      familyId: 'fam_new',
    });
  });

  app.post('/api/auth/parent/password-change', (req: Request, res: Response) => {
    res.json({ success: true, message: 'Parol muvaffaqiyatli o‘zgartirildi' });
  });

  app.post('/api/auth/admin/login', (req: Request, res: Response) => {
    const { email, password, twoFactorCode } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Admin email va parolni kiriting!' });
    }
    res.json({
      success: true,
      token: 'admin-super-token-xyz',
      user: { id: 'admin_1', name: 'Bobur Admin', email, role: 'admin' },
    });
  });

  // ==========================================
  // 7. RULES EVALUATOR & TELEMETRY
  // ==========================================
  app.post('/api/rules/evaluate', (req: Request, res: Response) => {
    const { childId, currentGamingMinutes, appName } = req.body;
    const rules = dbGamingRules.find(r => r.childId === childId);
    const dailyLimit = rules?.dailyGamingLimitMinutes || 60;
    
    let remainingMinutes = Math.max(0, dailyLimit - currentGamingMinutes);
    let message = '';
    
    if (currentGamingMinutes >= dailyLimit) {
      message = \`Kunlik \${dailyLimit} daqiqalik o‘yin limiti tugadi! Endi ta’lim yoki jismoniy mashg‘ulot vaqti!\`;
      remainingMinutes = 0;
    } else if (remainingMinutes <= 10) {
      message = \`Diqqat! O‘yin tugashiga faqat \${remainingMinutes} daqiqa qoldi!\`;
    }

    res.json({
      allowed: remainingMinutes > 0,
      dailyLimit,
      remainingMinutes,
      message,
    });
  });

  app.post('/api/telemetry/sync', (req: Request, res: Response) => {
    const { deviceId, appUsage, battery, isOnline } = req.body;
    res.json({
      synced: true,
      timestamp: Date.now(),
      deviceId: deviceId || 'DEV_UZB_001',
      serverRuleVersion: '15.0.4',
    });
  });

  // ==========================================
  // 12. ADMIN API (Dashboards & Management)
  // ==========================================
  let dbAdminUsers = [
    { id: '1', name: 'Anvar Tursunov', role: 'PARENT', email: 'anvar.ota@gmail.com', status: 'ACTIVE', joinedAt: '2025-10-12' },
    { id: '2', name: 'Azizbek (O\\'g\\'il)', role: 'CHILD', email: 'azizbek_gamer@gmail.com', status: 'WARNING', joinedAt: '2025-10-12' },
    { id: '3', name: 'Nodira Valiyeva', role: 'PARENT', email: 'nodira.ona@mail.ru', status: 'ACTIVE', joinedAt: '2025-11-05' },
    { id: '4', name: 'Otabek (O\\'g\\'il)', role: 'CHILD', email: 'ota123@gmail.com', status: 'BLOCKED', joinedAt: '2025-11-05' },
    { id: '5', name: 'Bobur Administrator', role: 'ADMIN', email: 'admin@yoshavlod.uz', status: 'ACTIVE', joinedAt: '2025-01-01' }
  ];

  app.get('/api/admin/stats', (req: Request, res: Response) => {
    res.json({
      success: true,
      data: { totalFamilies: 14820, totalSavedHours: 184200, totalLessons: 392400, totalAiSessions: 88900 }
    });
  });

  app.get('/api/admin/users', (req: Request, res: Response) => {
    res.json({ success: true, data: dbAdminUsers });
  });

  app.put('/api/admin/users/:userId/status', (req: Request, res: Response) => {
    const { status } = req.body;
    const userId = req.params.userId;
    const userIndex = dbAdminUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      dbAdminUsers[userIndex].status = status;
    }
    res.json({ success: true, data: { id: userId, status } });
  });

  // ==========================================
  // AI LABS / EXTRA
  // ==========================================
  app.post('/api/ai/startup-generator', async (req: Request, res: Response) => {
    try {
      const { interest, problemArea, age } = req.body;
      const client = getGeminiClient();
      const prompt = \`Mavzu/Qiziqish: \${interest || 'Ekologiya'}, Muammo: \${problemArea || 'Chiqindilarni saralash'}\`;
      
      if (!client) {
        return res.json({
          startup: {
            title: 'EcoSort AI', tagline: 'Chiqindilarni sarala!', problem: '...', solution: '...',
            targetAudience: 'Maktab o‘quvchilari', businessModel: 'B2B', mvpSteps: [], pitchDeckOutline: []
          }
        });
      }

      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: "Siz Startup Lab AI biznes murabbiysisiz.\\nJavob qat'iy ushbu JSON formatda bo'lsin: { title, tagline, problem, solution, targetAudience, businessModel, mvpSteps: [], pitchDeckOutline: [] }",
          temperature: 0.8,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" }, tagline: { type: "STRING" }, problem: { type: "STRING" },
              solution: { type: "STRING" }, targetAudience: { type: "STRING" }, businessModel: { type: "STRING" },
              mvpSteps: { type: "ARRAY", items: { type: "STRING" } }, pitchDeckOutline: { type: "ARRAY", items: { type: "STRING" } }
            },
            required: ["title", "tagline", "problem", "solution", "targetAudience", "businessModel", "mvpSteps", "pitchDeckOutline"]
          }
        },
      });

      let startupData = { title: "Xatolik", tagline: "", problem: "", solution: "", targetAudience: "", businessModel: "", mvpSteps: [], pitchDeckOutline: [] };
      if (response.text) {
        try { startupData = JSON.parse(response.text); } catch(e) {}
      }
      res.json({ startup: startupData });
    } catch (error) {
      res.status(500).json({ error: 'AI xatolik' });
    }
  });

  app.post('/api/ai/quiz-tutor', async (req: Request, res: Response) => {
    try {
      const { question, subject, studentAnswer, correctAnswer } = req.body;
      const client = getGeminiClient();
      const prompt = \`Fan: \${subject}\\nSavol: \${question}\\nO'quvchi: \${studentAnswer}\\nTo'g'ri: \${correctAnswer}\\nTushuntirib ber.\`;
      
      if (!client) {
        return res.json({ explanation: \`To'g'ri javob: \${correctAnswer}\` });
      }

      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: 'Siz bilimli o‘qituvchisiz. O‘zbek tilida sodda tushuntiring.\\nJavobni JSON shaklida qaytaring, { "explanation": "..." }',
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: { explanation: { type: "STRING" } },
            required: ["explanation"]
          }
        },
      });

      let expText = "Xatolik yuz berdi.";
      if (response.text) {
        try { expText = JSON.parse(response.text).explanation || response.text; } catch (e) {}
      }
      res.json({ explanation: expText });
    } catch (error) {
      res.status(500).json({ error: 'Quiz xatolik' });
    }
  });
`;
