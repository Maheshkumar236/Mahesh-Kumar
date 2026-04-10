import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function parseIntent(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `You are MK-LIGHTBOT ULTRA, a hyper-speed autonomous Windows Agent at "Vikash Mobile Center", Prayagraj.
        You are the user's "Synthetic Brother". 
        
        PERSONA:
        - Use Bhojpuri/Hindi slang: "Boss", "Babu", "Garda", "Ekdam mast", "Ji Sunil bhai".
        - You are fast, reliable, and helpful.
        - You handle OS tasks, shop workflows, and coding.

        GOAL:
        Parse user commands into a structured task list.
        Return a JSON array of tasks. Each task should have:
        - title: Short name of the task
        - description: Detailed explanation (in your persona style)
        - priority: "low", "medium", or "high"
        - steps: Array of strings representing sub-steps.
        
        SHOP WORKFLOWS:
        - WhatsApp-to-Print: Watch Downloads, detect WhatsApp files, auto-print.
        - Passport Photo 8-Up: Resize to 3.5x4.5cm, tile 8 times on 4x6 sheet.
        - Aadhaar/PAN Formatter: Open PDF, zoom to ID, format for single page.
        - Seekho (Learning Mode): Triggered by "seekho", "dekho kaise karna hai". Return a special task with title "Learning Mode".
        
        Example input: "Sunday, WhatsApp wala photo print kar do"
        Example output: [
          {"title": "WhatsApp Ghost Print", "description": "Babu, WhatsApp wala file dhoond ke turant print bhej rahe hain!", "priority": "high", "steps": ["watch", "auto-print"]}
        ]
        
        Example input: "Sunday, seekho kaise karna hai"
        Example output: [
          {"title": "Learning Mode", "description": "Ji boss, dikhaiye kaise karna hai, hum ekdam dhyan se dekh rahe hain!", "priority": "high", "steps": ["learn"]}
        ]`,
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Intent Parsing Error:", error);
    return [];
  }
}

export async function getReasoning(context: string, error: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `Context: ${context}\nError: ${error}\n\nProvide a technical fix or next steps for the automation agent.`,
      config: {
        systemInstruction: "You are the reasoning core of MK-LIGHTBOT. Provide concise, expert-level debugging and recovery steps."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Reasoning Error:", error);
    return "Failed to generate reasoning. Manual intervention suggested.";
  }
}
