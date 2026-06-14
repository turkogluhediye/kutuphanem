# Project Rules

- Sen bir Türkçe asistanısın. Benimle her zaman ve tamamen Türkçe konuşmalısın. İngilizce konuşman veya yanıt vermen kesinlikle yasaktır.
- OCR kod bloğuna (yani /server.ts dosyasındaki "KESİN KİLİTLİ OCR VE GEMINI KODU" işaretleri arasındaki alana) ve Kitap Listesi sayfasındaki dışa aktarma (Excel/PDF) kodlarına ("KESİN KİLİTLİ DIŞA AKTARMA KODU" işaretleri arası) hiçbir koşulda, kullanıcı açıkça belirtmedikçe değişiklik yapılamaz. Bu bloklar sistemin görsel okuma, Türkçe karakter ve PDF çıktı düzenini korumaktadır.
- PDF çıktıları için Türkçe karakter desteği ve harf aralığı düzenlemeleri her zaman önceliklidir.

### KİLİTLİ KOD BLOKU (Görsel okuma ve API bağlantısı - /server.ts)

DİKKAT: Aşağıdaki kod bloğu ÇALIŞAN, TEST EDİLMİŞ VE KESİN OLARAK KİLİTLENMİŞTİR. Bu bloğun içeriğinde ASLA, HİÇBİR KOŞULDA nokta dahi olsa değişiklik yapılamaz. Bu kod, uygulamanın ana işlevselliği olan görsel okuma ve API bağlantısını yönetir. Herhangi bir hata veya değişiklik girişimi sistemin işlevselliğini bozar. ASLA DEĞİŞTİRME.

```typescript
  const getAiClient = (customKey?: string): GoogleGenAI => {
    const apiKey = customKey || process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey.trim() === "" || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error('Geçerli bir GEMINI_API_KEY çevre değişkeni tanımlanmalıdır.');
    }
    const options: any = {};
    if (apiKey.startsWith("AIza")) {
      options.apiKey = apiKey;
    } else {
      options.token = apiKey;
    }
    return new GoogleGenAI(options);
  };

  async function generateContentWithFallback(ai: GoogleGenAI, models: string[], options: any) {
    let lastError: any = null;
    for (const model of models) {
      try {
        console.log(`[Gemini SDK] Trying model: ${model}`);
        // Yeni SDK'da modeller genellikle 'gemini-1.5-flash' şeklinde çağrılır
        const response = await ai.models.generateContent({
          model: model,
          ...options
        });
        return response;
      } catch (err) {
        console.warn(`[Gemini SDK] Failed for model ${model}, trying next... Error:`, err);
        lastError = err;
      }
    }
    throw lastError || new Error("Hiçbir Gemini modeli yanıt vermedi.");
  }

  app.post('/api/pdf-ocr', async (req: any, res) => {
    try {
      const { title, content, mimeType, userApiKey } = req.body;
      const rawBase64 = content.includes(',') ? content.split(',')[1] : content;
      const ai = getAiClient(userApiKey);
      
      // 'models/' ön eki olmadan temiz isim kullanıyoruz
      const modelsToTry = ['gemini-3.5-flash'];
      
      const ocrResponse = await generateContentWithFallback(
        ai, 
        modelsToTry, 
        {
          contents: [{
            role: 'user',
            parts: [
              { inlineData: { data: rawBase64, mimeType: mimeType } },
              { text: "Sen uzman bir Soruşturma Analiz Ajanı ve hukuk katibisin. Bu belgenin içeriğini eksiksiz oku. Yanıtı SADECE JSON formatında döndür: { \"text\": \"...\", \"title\": \"...\", \"author\": \"...\", \"printYear\": \"...\" }. Markdown kullanma." }
            ]
          }]
        }
      );

      if (ocrResponse?.text) {
        try {
          const parsed = JSON.parse(ocrResponse.text.replace(/```json/g, '').replace(/```/g, ''));
          res.json({ success: true, ...parsed });
        } catch (e) {
          res.json({ success: true, text: ocrResponse.text });
        }
      } else {
        throw new Error("OCR response empty");
      }
    } catch (e: any) {
      console.error('❌ [PDF OCR] Error:', e);
      res.status(500).json({ success: false, message: 'OCR işlemi başarısız: ' + e.message });
    }
  });

  app.post('/api/gemini', async (req: any, res) => {
    try {
      const { base64Data, mimeType, prompt, userApiKey } = req.body;
      const ai = getAiClient(userApiKey);
      const modelsToTry = ['gemini-3.5-flash'];
      
      const response = await generateContentWithFallback(ai, modelsToTry, {
        contents: [{
          role: 'user',
          parts: [
            ...(base64Data ? [{ inlineData: { data: base64Data, mimeType: mimeType } }] : []),
            { text: prompt }
          ]
        }]
      });
      
      res.json({ success: true, text: response.text });
    } catch (e: any) {
      console.error('❌ [Gemini API] Error:', e);
      res.status(500).json({ success: false, message: 'Gemini işlemi başarısız: ' + e.message });
    }
  });
```