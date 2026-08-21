const fs = require('fs');

let code = fs.readFileSync('server.ts', 'utf8');

// Replace the simple generateContent in Mentor with one that uses responseSchema
code = code.replace(
  /const response = await client\.models\.generateContent\(\{\s*model: 'gemini-2\.5-flash',\s*contents: prompt,\s*config: \{\s*systemInstruction,\s*temperature: 0\.7,\s*\},\s*\}\);/g,
  `const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction + "\\nIltimos javobni JSON formatida qaytaring. reply maydoni sening javobing, suggestions esa foydalanuvchiga 3 ta tavsiya etiladigan qisqa davomiy javoblar ro'yxati.",
          temperature: 0.7,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              reply: { type: "STRING" },
              suggestions: { type: "ARRAY", items: { type: "STRING" } }
            },
            required: ["reply", "suggestions"]
          }
        },
      });`
);

code = code.replace(
  /const replyText = response\.text \|\| 'Kechirasiz[^']*';\s*res\.json\(\{\s*reply: replyText,\s*suggestions: \[\s*'Dars rejasini davom ettirish',\s*'Yangi vazifa \(Daily Mission\) ber',\s*'Karyera yo‘nalishimni aniqlaymiz',\s*\],\s*\}\);/g,
  `let replyText = 'Kechirasiz, xatolik yuz berdi.';
      let suggestions = ['Dars rejasini davom ettirish', 'Yangi vazifa ber', 'Karyera yo‘nalishimni aniqlaymiz'];
      if (response.text) {
        try {
          const parsed = JSON.parse(response.text);
          replyText = parsed.reply || replyText;
          suggestions = parsed.suggestions || suggestions;
        } catch(e) {
          replyText = response.text;
        }
      }
      res.json({ reply: replyText, suggestions });`
);

fs.writeFileSync('server.ts', code);
console.log('AI Mentor patched successfully.');
