import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS, CAFE_ARABIC_NAME } from "../constants";

let client: GoogleGenAI | null = null;

const getClient = () => {
  if (!client && process.env.API_KEY) {
    client = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return client;
};

export const generateBaristaResponse = async (userMessage: string): Promise<string> => {
  const ai = getClient();
  if (!ai) {
    return "عذراً، خدمة الباريستا الذكي غير متوفرة حالياً (مفتاح API مفقود).";
  }

  // Construct context based on the menu
  const menuContext = MENU_ITEMS.map(item => `- ${item.name} (${item.category}): ${item.description}`).join('\n');
  
  const prompt = `
    أنت باريستا خبير وودود في "${CAFE_ARABIC_NAME}".
    مهمتك هي مساعدة العملاء في اختيار مشروبهم أو طبقهم المفضل من القائمة التالية فقط.
    
    القائمة:
    ${menuContext}
    
    تعليمات:
    1. تحدث باللغة العربية بلهجة سعودية بيضاء ودودة.
    2. كن مختصراً ومفيداً.
    3. اقترح عناصر من القائمة بناءً على طلب العميل (مثلاً: يحب الحالي، يحب القهوة المرة، يحب الحلى).
    4. إذا سأل العميل عن شيء غير موجود، اعتذر بلطف واقترح بديلاً موجوداً.
    
    سؤال العميل: "${userMessage}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "عذراً، لم أستطع فهم طلبك تماماً.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ بسيط أثناء التفكير في اقتراح لك. هل يمكنك المحاولة مرة أخرى؟";
  }
};