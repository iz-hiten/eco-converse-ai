
export type AppMode = 'ai' | 'non-ai';

export interface ChatMessage {
  id: number;
  role: 'user' | 'model';
  content: string;
  isError?: boolean;
}

export type FootprintCategory = 'transport' | 'energy' | 'diet' | 'goods';

export interface FootprintData {
  transport: number;
  energy: number;
  diet: number;
  goods: number;
  total: number;
}

export interface ParameterSettings {
  tone: string;
  question_style: string;
}

export interface GeminiResponse {
  analysis: string;
  next_question: string;
  calculation: {
    category: FootprintCategory;
    value_in_kg_co2e: number;
  };
  suggestion: string;
  is_final_estimate: boolean;
}
