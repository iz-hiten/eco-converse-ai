
import { GeminiResponse, FootprintCategory } from '../types';

interface NonAiState {
  step: number;
  data: {
    transport?: string;
    energy?: number;
    diet?: string;
    goods?: string;
  };
}

const QUESTIONS = [
  "How do you typically get to work or school? (e.g., Car, Bus, Train, Bike, or Walk)",
  "Got it! Next, about how many hours of electricity do you use at home each day? (Just give me a number)",
  "Interesting. What's your primary diet like? (e.g., Meat-heavy, Balanced, Vegetarian, or Vegan)",
  "Almost there! How often do you buy new clothes or electronics? (e.g., Weekly, Monthly, or Rarely)"
];

const CATEGORIES: FootprintCategory[] = ['transport', 'energy', 'diet', 'goods'];

export function getNonAiResponse(userMessage: string, step: number): GeminiResponse {
  const normalizedMessage = userMessage.toLowerCase();
  let value = 0;
  let analysis = "";
  let suggestion = "";
  const category = CATEGORIES[step] || 'goods';

  switch (step) {
    case 0: // Transport
      if (normalizedMessage.includes('car')) {
        value = 5.0;
        analysis = "Cars contribute significantly to individual emissions.";
        suggestion = "Consider carpooling or using public transit when possible.";
      } else if (normalizedMessage.includes('bus') || normalizedMessage.includes('train')) {
        value = 1.5;
        analysis = "Public transit is a much greener way to travel!";
        suggestion = "Keep using public transport to keep your footprint low.";
      } else {
        value = 0.1;
        analysis = "Walking or biking is the best for the planet!";
        suggestion = "You're already doing great with your commute!";
      }
      break;
    case 1: // Energy
      const hours = parseInt(normalizedMessage.replace(/[^0-9]/g, '')) || 8;
      value = hours * 0.5;
      analysis = `Using electricity for ${hours} hours daily adds up.`;
      suggestion = "Switching to LED bulbs or turning off unused appliances can help.";
      break;
    case 2: // Diet
      if (normalizedMessage.includes('meat')) {
        value = 4.0;
        analysis = "Meat-heavy diets have a higher carbon impact due to livestock farming.";
        suggestion = "Try 'Meatless Mondays' to start reducing your impact.";
      } else if (normalizedMessage.includes('vegetarian')) {
        value = 1.5;
        analysis = "A vegetarian diet significantly lowers your footprint.";
        suggestion = "Exploring vegan options can further reduce your impact.";
      } else if (normalizedMessage.includes('vegan')) {
        value = 0.8;
        analysis = "A vegan diet is one of the most effective ways to reduce your footprint.";
        suggestion = "Share your favorite vegan recipes with friends!";
      } else {
        value = 2.5;
        analysis = "A balanced diet has a moderate impact.";
        suggestion = "Reducing red meat consumption is a good first step.";
      }
      break;
    case 3: // Goods
      if (normalizedMessage.includes('weekly')) {
        value = 3.0;
        analysis = "Frequent consumption of new goods increases manufacturing emissions.";
        suggestion = "Consider buying second-hand or repairing items instead of buying new.";
      } else if (normalizedMessage.includes('monthly')) {
        value = 1.5;
        analysis = "Monthly shopping has a moderate impact.";
        suggestion = "Try a 'no-buy' month to see how it affects your habits.";
      } else {
        value = 0.5;
        analysis = "Rarely buying new goods is very sustainable!";
        suggestion = "Keep prioritizing quality over quantity.";
      }
      break;
  }

  const isFinal = step >= QUESTIONS.length - 1;

  return {
    analysis,
    next_question: isFinal ? "That's all the info I need! Here's your total estimate." : QUESTIONS[step + 1],
    calculation: {
      category,
      value_in_kg_co2e: value,
    },
    suggestion,
    is_final_estimate: isFinal,
  };
}
