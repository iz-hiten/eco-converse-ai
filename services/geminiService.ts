
import { GoogleGenAI } from '@google/genai';
import { ChatMessage, GeminiResponse, ParameterSettings } from '../types';
import { SYSTEM_INSTRUCTION, RESPONSE_SCHEMA } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function getAiResponse(
  history: ChatMessage[],
  parameters: ParameterSettings
): Promise<GeminiResponse> {
  
  const model = ai.models.generateContent;

  const fullSystemInstruction = `${SYSTEM_INSTRUCTION}
  
  **User-defined Parameters:**
  *   Your conversational tone should be: ${parameters.tone}.
  *   Your question style should be: ${parameters.question_style}.
  `;

  // Format the history for the API.
  const contents = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.content }],
  }));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: fullSystemInstruction,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    // Basic validation
    if (!jsonText.startsWith('{') || !jsonText.endsWith('}')) {
       throw new Error("Invalid JSON response from AI");
    }
    
    const parsedResponse = JSON.parse(jsonText) as GeminiResponse;
    
    // Ensure calculation category is valid
    const validCategories = ['transport', 'energy', 'diet', 'goods'];
    if (!validCategories.includes(parsedResponse.calculation.category)) {
      console.warn(`AI returned invalid category: ${parsedResponse.calculation.category}. Defaulting to 'goods'.`);
      parsedResponse.calculation.category = 'goods';
    }

    return parsedResponse;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get a response from the AI service.");
  }
}
