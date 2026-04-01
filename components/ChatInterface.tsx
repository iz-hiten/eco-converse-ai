
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { SendIcon, UserIcon, BotIcon } from './Icons';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  isFinal: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isLoading, isFinal }) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-grow p-4 sm:p-6 space-y-6 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start gap-3 max-w-xl ${
              message.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
            }`}
          >
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                message.role === 'user' ? 'bg-eco-green' : 'bg-eco-brown'
              }`}
            >
              {message.role === 'user' ? (
                <UserIcon className="w-6 h-6 text-white" />
              ) : (
                <BotIcon className="w-6 h-6 text-white" />
              )}
            </div>
            <div
              className={`px-4 py-3 rounded-2xl ${
                message.role === 'user'
                  ? 'bg-eco-green text-white rounded-br-none'
                  : `bg-gray-100 text-eco-brown rounded-bl-none ${message.isError ? 'bg-red-100 text-red-800' : ''}`
              }`}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-3 max-w-xl mr-auto">
            <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-eco-brown">
              <BotIcon className="w-6 h-6 text-white" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-gray-100 text-eco-brown rounded-bl-none">
              <div className="flex items-center justify-center space-x-1">
                <div className="w-2 h-2 bg-eco-brown/50 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-eco-brown/50 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-eco-brown/50 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 bg-white border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <input
            type="text"
            value={isFinal ? "Thank you! Your estimate is complete." : inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={isFinal ? "Calculation complete." : "Type your message..."}
            disabled={isLoading || isFinal}
            className="w-full px-4 py-2 text-sm text-eco-brown bg-gray-100 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-eco-green transition"
          />
          <button
            type="submit"
            disabled={isLoading || isFinal}
            className="flex-shrink-0 w-10 h-10 bg-eco-green rounded-full text-white flex items-center justify-center hover:bg-eco-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-eco-green-dark disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
