
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ChatMessage, FootprintData, ParameterSettings, AppMode, GeminiResponse } from './types';
import { getAiResponse } from './services/geminiService';
import { getNonAiResponse } from './services/nonAiService';
import ChatInterface from './components/ChatInterface';
import FootprintDisplay from './components/FootprintDisplay';
import Suggestions from './components/Suggestions';
import ParameterRefinement from './components/ParameterRefinement';
import { LeafIcon, BotIcon, UserIcon } from './components/Icons';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('non-ai');
  const [userApiKey, setUserApiKey] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [footprintData, setFootprintData] = useState<FootprintData>({
    transport: 0,
    energy: 0,
    diet: 0,
    goods: 0,
    total: 0,
  });
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isFinal, setIsFinal] = useState<boolean>(false);
  const [nonAiStep, setNonAiStep] = useState<number>(0);
  const [parameterSettings, setParameterSettings] = useState<ParameterSettings>({
    tone: 'Friendly and encouraging',
    question_style: 'Open-ended',
  });

  const isMounted = useRef(true);

  const startConversation = useCallback((currentMode: AppMode) => {
    const greeting = currentMode === 'ai' 
      ? "Hello! I'm your AI eco-assistant. I'll use advanced logic to estimate your footprint. What's your daily commute like?"
      : "Hi! I'm here to help you estimate your carbon footprint using a simple conversational guide. To start, how do you typically get to work or school? (e.g., Car, Bus, Train, Bike, or Walk)";
    
    const initialMessage: ChatMessage = {
      id: Date.now(),
      role: 'model',
      content: greeting,
    };
    setChatHistory([initialMessage]);
    setNonAiStep(0);
    setIsFinal(false);
    setFootprintData({ transport: 0, energy: 0, diet: 0, goods: 0, total: 0 });
    setSuggestions([]);
  }, []);

  useEffect(() => {
    isMounted.current = true;
    startConversation('non-ai');
    setIsLoading(false);

    return () => {
      isMounted.current = false;
    };
  }, [startConversation]);

  const handleSendMessage = useCallback(async (userMessage: string) => {
    if (!userMessage.trim() || isLoading || isFinal) return;

    const newUserMessage: ChatMessage = {
      id: Date.now(),
      role: 'user',
      content: userMessage,
    };

    const newHistory = [...chatHistory, newUserMessage];
    setChatHistory(newHistory);
    setIsLoading(true);
    setError(null);

    try {
      let aiResponse: GeminiResponse;

      if (mode === 'ai') {
        aiResponse = await getAiResponse(newHistory, parameterSettings, userApiKey);
      } else {
        // Simulate a small delay for "Non-AI" mode to feel more natural
        await new Promise(resolve => setTimeout(resolve, 600));
        aiResponse = getNonAiResponse(userMessage, nonAiStep);
        setNonAiStep(prev => prev + 1);
      }

      if (!isMounted.current) return;
      
      const { analysis, next_question, calculation, suggestion, is_final_estimate } = aiResponse;
      
      const modelResponseContent = `${analysis} ${next_question}`;

      const newModelMessage: ChatMessage = {
        id: Date.now() + 1,
        role: 'model',
        content: modelResponseContent,
      };

      setChatHistory(prev => [...prev, newModelMessage]);
      
      setFootprintData(prevData => {
        const newCategoryValue = prevData[calculation.category] + calculation.value_in_kg_co2e;
        const newTotal = prevData.total + calculation.value_in_kg_co2e;
        return {
          ...prevData,
          [calculation.category]: newCategoryValue,
          total: newTotal,
        };
      });

      if (suggestion) {
        setSuggestions(prev => [suggestion, ...prev.slice(0, 4)]);
      }

      if (is_final_estimate) {
        setIsFinal(true);
      }

    } catch (err: any) {
      console.error(err);
      const errorMessage = err.message || 'Sorry, I encountered an issue. Please try again.';
      setError(errorMessage);
      setChatHistory(prev => [...prev, {id: Date.now() + 1, role: 'model', content: errorMessage, isError: true}]);
    } finally {
      if (isMounted.current) {
        setIsLoading(false);
      }
    }
  }, [chatHistory, isLoading, isFinal, parameterSettings, mode, userApiKey, nonAiStep]);
  
  const resetCalculator = () => {
     setIsLoading(true);
     startConversation(mode);
     setIsLoading(false);
  }

  const toggleMode = (newMode: AppMode) => {
    setMode(newMode);
    startConversation(newMode);
  };

  return (
    <div className="flex flex-col h-screen font-sans bg-eco-white text-eco-brown">
      <header className="w-full p-4 bg-white border-b border-eco-green-dark/20 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LeafIcon className="w-8 h-8 text-eco-green" />
          <h1 className="text-xl md:text-2xl font-bold text-eco-green-dark">Eco-Converse</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => toggleMode('non-ai')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${mode === 'non-ai' ? 'bg-white shadow-sm text-eco-green-dark' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Standard
            </button>
            <button 
              onClick={() => toggleMode('ai')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${mode === 'ai' ? 'bg-white shadow-sm text-eco-green-dark' : 'text-gray-500 hover:text-gray-700'}`}
            >
              AI Powered
            </button>
          </div>
          <button onClick={resetCalculator} className="px-4 py-2 text-sm font-medium text-white bg-eco-green rounded-lg shadow-md hover:bg-eco-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-eco-green-dark transition-colors">
            Reset
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        {/* Left: Chat Interface */}
        <div className="flex-grow lg:w-2/3 flex flex-col bg-white">
          {mode === 'ai' && !userApiKey && !process.env.GEMINI_API_KEY && (
            <div className="p-4 bg-amber-50 border-b border-amber-200 text-amber-800 text-sm flex flex-col sm:flex-row items-center gap-3">
              <p className="flex-grow font-medium">AI mode requires a Gemini API Key. Standard mode is recommended if you don't have one.</p>
              <input 
                type="password" 
                placeholder="Enter Gemini API Key..."
                value={userApiKey}
                onChange={(e) => setUserApiKey(e.target.value)}
                className="w-full sm:w-64 px-3 py-1.5 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          )}
          <ChatInterface 
            messages={chatHistory} 
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            isFinal={isFinal}
          />
        </div>

        {/* Right: Dashboard */}
        <aside className="w-full lg:w-1/3 bg-slate-50 border-l border-gray-200 p-4 sm:p-6 flex flex-col gap-6 overflow-y-auto">
          <div className="lg:hidden flex bg-gray-100 p-1 rounded-lg mb-2">
            <button 
              onClick={() => toggleMode('non-ai')}
              className={`flex-1 py-2 text-xs font-medium rounded-md transition-all ${mode === 'non-ai' ? 'bg-white shadow-sm text-eco-green-dark' : 'text-gray-500'}`}
            >
              Standard
            </button>
            <button 
              onClick={() => toggleMode('ai')}
              className={`flex-1 py-2 text-xs font-medium rounded-md transition-all ${mode === 'ai' ? 'bg-white shadow-sm text-eco-green-dark' : 'text-gray-500'}`}
            >
              AI Powered
            </button>
          </div>
          <FootprintDisplay data={footprintData} />
          <Suggestions suggestions={suggestions} />
          {mode === 'ai' && (
            <ParameterRefinement settings={parameterSettings} onSettingsChange={setParameterSettings} />
          )}
        </aside>
      </main>
    </div>
  );
};

export default App;
