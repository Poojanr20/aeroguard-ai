import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle, ArrowRight, CornerDownLeft, RefreshCw, Key, ShieldCheck } from 'lucide-react';
import { AirQualityData, FamilyProfile, ChatMessage } from '../types';
import { askAeroSageAssistant, getStoredApiKey } from '../services/geminiService';

interface AeroSageAssistantProps {
  airQuality: AirQualityData;
  profile: FamilyProfile;
  onOpenSettingsModal: () => void;
  onNavigateToTab: (tabId: string) => void;
}

export const AeroSageAssistant: React.FC<AeroSageAssistantProps> = ({
  airQuality,
  profile,
  onOpenSettingsModal,
  onNavigateToTab,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      timestamp: 'Just now',
      text: `### 👋 Hello! I'm AeroSage, your Winter Smog & Community Air Defense Assistant.

I am actively tracking atmospheric inversion dynamics and pollution levels in **${airQuality.city}** (Current AQI: **${airQuality.aqi}**, **${airQuality.levelLabel}**).

${profile.familyMembers.hasAsthmaOrRespiratory ? '⚠️ **Respiratory Watch Active**: I have noted an asthmatic/respiratory profile in your household. I will prioritize strict aerosol suppression and emergency prevention guidelines.' : 'I am customized to your household profile.'}

**How can I help you today?**
- Ask about whether outdoor exercise or school sports are safe today
- Get a step-by-step DIY Corsi-Rosenthal air purifier guide under $35
- Find your home's safest 15-minute micro-ventilation window
- Compare heating alternatives or draft-sealing hacks`,
      suggestions: [
        'Can my kids play outside today?',
        'How to build a Corsi-Rosenthal DIY purifier under $40?',
        'When is the safest time to ventilate today?',
        'Do indoor snake plants actually clean PM2.5 smog?'
      ]
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const apiKey = getStoredApiKey();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputPrompt).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsLoading(true);

    try {
      const result = await askAeroSageAssistant(query, airQuality, profile);
      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: result.text,
        suggestions: result.suggestions
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e) {
      console.error(e);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: 'Sorry, I encountered an issue synthesizing the response. Please try again or check your settings.',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="rounded-3xl glass-panel p-6 border border-slate-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-emerald-400 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-cyan-500/20">
              <Bot className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">AeroSage GenAI Assistant</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                  {apiKey ? 'Gemini 1.5 Connected' : 'Evidence-Based Science Engine'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Context: {airQuality.city} (AQI {airQuality.aqi}) • Inversion Lid {airQuality.boundaryLayerHeight}m • {profile.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!apiKey && (
              <button
                onClick={onOpenSettingsModal}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-medium text-slate-300 hover:text-cyan-300 hover:border-slate-600 flex items-center gap-1.5 transition-colors"
              >
                <Key className="w-3.5 h-3.5 text-cyan-400" />
                <span>Add Gemini Key</span>
              </button>
            )}
            <button
              onClick={() => onNavigateToTab('radar')}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-medium text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>View Smog Radar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="rounded-3xl glass-panel border border-slate-800 flex flex-col h-[650px] overflow-hidden shadow-2xl">
        
        {/* Messages Stream Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                    isUser
                      ? 'bg-cyan-600 text-slate-950'
                      : 'bg-gradient-to-tr from-cyan-600 to-teal-500 text-slate-950'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-cyan-600 text-white font-medium rounded-tr-none'
                      : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none shadow-lg'
                  }`}
                >
                  <div className="whitespace-pre-line prose prose-invert prose-xs max-w-none">
                    {msg.text}
                  </div>

                  {/* Suggestion Chips */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                      {msg.suggestions.map((sug, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendMessage(sug)}
                          className="text-[11px] px-2.5 py-1 rounded-xl bg-slate-800/90 hover:bg-cyan-950/80 hover:text-cyan-300 border border-slate-700/80 text-slate-300 transition-colors text-left"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className={`text-[10px] mt-2 ${isUser ? 'text-cyan-200' : 'text-slate-500'} text-right`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex gap-3 mr-auto max-w-xl">
              <div className="w-8 h-8 rounded-xl shrink-0 bg-gradient-to-tr from-cyan-600 to-teal-500 text-slate-950 flex items-center justify-center font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div className="rounded-2xl rounded-tl-none bg-slate-900 border border-slate-800 p-4 text-xs text-slate-400 flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                <span>AeroSage is reasoning over micro-inversion physics and family health...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Preset Quick Chips Bar */}
        <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/60 overflow-x-auto flex items-center gap-2 text-xs">
          <span className="text-[10px] text-slate-500 uppercase font-semibold shrink-0">Prompts:</span>
          {[
            'Can my kids play outside today?',
            'How to build a $35 Corsi-Rosenthal Box?',
            'When to open windows for ventilation?',
            'Do houseplants really filter PM2.5?',
            'Safest winter heating option for babies'
          ].map((promptText, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(promptText)}
              className="shrink-0 text-[11px] px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-800 transition-colors"
            >
              {promptText}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder="Ask AeroSage about smog risks, DIY purifiers, kids' health, or sustainable habits..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={isLoading || !inputPrompt.trim()}
              className="px-4 sm:px-5 py-3 rounded-2xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:hover:bg-cyan-600 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors shadow-lg shadow-cyan-950/50"
            >
              <span>Ask</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
