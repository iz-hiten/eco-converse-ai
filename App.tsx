
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { ChatMessage, FootprintData, ParameterSettings } from './types';
import { getAiResponse } from './services/geminiService';
import ChatInterface from './components/ChatInterface';
import FootprintDisplay from './components/FootprintDisplay';
import Suggestions from './components/Suggestions';
import ParameterRefinement from './components/ParameterRefinement';
import { LeafIcon } from './components/Icons';

const App: React.FC = () => {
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
  const [parameterSettings, setParameterSettings] = useState<ParameterSettings>({
    tone: 'Friendly and encouraging',
    question_style: 'Open-ended',
  });

  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    // Initial greeting from AI
    const initialMessage: ChatMessage = {
      id: Date.now(),
      role: 'model',
      content: "Hello! I'm here to help you estimate your carbon footprint. To start, could you tell me a bit about how you typically get to work or school?",
    };
    setChatHistory([initialMessage]);
    setIsLoading(false);

    return () => {
      isMounted.current = false;
    };
  }, []);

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
      const aiResponse = await getAiResponse(newHistory, parameterSettings);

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

    } catch (err) {
      console.error(err);
      const errorMessage = 'Sorry, I encountered an issue. Please try rephrasing your answer or try again later.';
      setError(errorMessage);
      setChatHistory(prev => [...prev, {id: Date.now() + 1, role: 'model', content: errorMessage, isError: true}]);
    } finally {
      if (isMounted.current) {
        setIsLoading(false);
      }
    }
  }, [chatHistory, isLoading, isFinal, parameterSettings]);
  
  const resetCalculator = () => {
     setIsLoading(true);
     setChatHistory([]);
     setFootprintData({ transport: 0, energy: 0, diet: 0, goods: 0, total: 0 });
     setSuggestions([]);
     setError(null);
     setIsFinal(false);
     const initialMessage: ChatMessage = {
      id: Date.now(),
      role: 'model',
      content: "Let's start over! To begin, tell me about your daily commute.",
    };
    setChatHistory([initialMessage]);
    setIsLoading(false);
  }

  return (
    <div className="flex flex-col h-screen font-sans bg-eco-white text-eco-brown">
      <header className="w-full p-4 bg-white border-b border-eco-green-dark/20 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LeafIcon className="w-8 h-8 text-eco-green" />
          <h1 className="text-xl md:text-2xl font-bold text-eco-green-dark">Eco-Converse AI</h1>
        </div>
        <button onClick={resetCalculator} className="px-4 py-2 text-sm font-medium text-white bg-eco-green rounded-lg shadow-md hover:bg-eco-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-eco-green-dark transition-colors">
          Reset
        </button>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        {/* Left: Chat Interface */}
        <div className="flex-grow lg:w-2/3 flex flex-col bg-white">
          <ChatInterface 
            messages={chatHistory} 
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            isFinal={isFinal}
          />
        </div>

        {/* Right: Dashboard */}
        <aside className="w-full lg:w-1/3 bg-slate-50 border-l border-gray-200 p-4 sm:p-6 flex flex-col gap-6 overflow-y-auto">
          <FootprintDisplay data={footprintData} />
          <Suggestions suggestions={suggestions} />
          <ParameterRefinement settings={parameterSettings} onSettingsChange={setParameterSettings} />
        </aside>
      </main>
    </div>
  );
};

export default App;
