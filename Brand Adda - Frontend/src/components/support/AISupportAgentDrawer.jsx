import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, Package, RefreshCw, Truck, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { apiClient } from '../../api/apiClient';

export const AISupportAgentDrawer = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I'm Brand Adda Customer Support AI. How can I help you today?",
      options: ['Track my order', 'Return policy', 'Shipping times', 'Find my size']
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (queryText) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setLoading(true);

    try {
      const res = await apiClient.askSupport(textToSend);
      if (res.success && res.data) {
        const botMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          text: res.data.answer,
          cardType: res.data.cardType,
          data: res.data.data
        };
        setMessages(prev => [...prev, botMsg]);
      } else {
        setMessages(prev => [
          ...prev,
          { id: Date.now() + 1, sender: 'bot', text: 'Brand Adda Support AI is currently taking a moment. Please try again.' }
        ]);
      }
    } catch {
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', text: 'Failed to connect to Brand Adda Support services.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[450px] bg-white shadow-2xl border-l border-gray-100 flex flex-col animate-slideInRight">
      
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-gray-100 bg-gradient-to-r from-gray-900 to-black text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-md">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-black tracking-tight flex items-center gap-2">
              Brand Adda Support AI <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </h2>
            <p className="text-[11px] text-gray-300 font-medium">Order tracking, returns, sizing & policy support</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Action Pills Header */}
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200/80 flex items-center gap-2 overflow-x-auto scrollbar-none">
        {[
          { label: 'Track Order', icon: Package, query: 'Where is my order?' },
          { label: 'Return Policy', icon: RefreshCw, query: 'What is the return policy?' },
          { label: 'Shipping Info', icon: Truck, query: 'How long does shipping take?' },
          { label: 'Find Size', icon: HelpCircle, query: 'How do I find my size?' }
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => handleSend(item.query)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-extrabold text-gray-700 flex items-center gap-1.5 hover:bg-black hover:text-white transition-all shadow-xs"
          >
            <item.icon className="w-3.5 h-3.5" /> {item.label}
          </button>
        ))}
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-3xl p-4 text-xs font-medium leading-relaxed shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-black text-white rounded-br-none font-bold'
                  : 'bg-gray-100/90 text-gray-900 rounded-bl-none border border-gray-200/60'
              }`}
            >
              <p className="whitespace-pre-line">{msg.text}</p>

              {/* Render Backend Order Card if applicable */}
              {msg.cardType === 'order' && msg.data && (
                <div className="mt-3 p-3 rounded-2xl bg-white border border-gray-200 text-black space-y-1">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span>Order #{String(msg.data.orderId).slice(-6)}</span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px] uppercase font-black">
                      {msg.data.status}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-gray-600">Total: ₹{msg.data.totalAmount}</p>
                </div>
              )}

              {/* Render Option Pills if provided */}
              {msg.options && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {msg.options.map(opt => (
                    <button
                      key={opt}
                      onClick={() => handleSend(opt)}
                      className="px-2.5 py-1 rounded-full bg-white border border-gray-300 text-[11px] font-bold text-purple-900 hover:bg-purple-600 hover:text-white transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl bg-gray-100 text-xs font-bold text-gray-500 animate-pulse">
              Brand Adda Support AI is typing...
            </div>
          </div>
        )}
      </div>

      {/* Input Footer */}
      <div className="p-4 border-t border-gray-100 bg-white">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask about orders, returns, sizes..."
            className="flex-1 px-4 py-3 rounded-2xl bg-gray-100 border border-gray-200 text-xs font-bold text-black focus:outline-none focus:border-black"
          />
          <button
            type="submit"
            disabled={loading || !inputQuery.trim()}
            className="p-3 rounded-2xl bg-black text-white disabled:opacity-40 hover:bg-gray-800 transition-all shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
};
