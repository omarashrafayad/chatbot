'use client';

import { useState, useRef, useEffect } from 'react';
import axios from 'axios';

type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
};

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatBot({ isOpen, onClose }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'ai', 
      content: 'مرحباً بك في وزارة الخارجية المصرية. أنا المساعد الذكي، كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي مباشرة أو اختيار إحدى الخدمات التالية:' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post('/api/chat', {
        question: userMessage.content,
        tone: 'friendly',
        format: 'paragraph',
        file: null,
        conversationHistory: messages.filter(m => m.role === 'user').map(m => m.content)
      });
      
      const aiResponse = response.data?.answer || response.data || 'عذراً، لم أستطع معالجة طلبك في الوقت الحالي.';
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: typeof aiResponse === 'string' ? aiResponse : JSON.stringify(aiResponse)
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error fetching AI response:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: 'حدث خطأ أثناء محاولة الاتصال بالخادم. يرجى التحقق من اتصالك والمحاولة مرة أخرى.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-[100] w-[450px] max-w-[calc(100vw-3rem)] h-[700px] bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col border border-white/20 animate-in fade-in slide-in-from-bottom-10 duration-500">
      {/* Header */}
      <div className="bg-brand-green p-6 text-white relative flex items-center justify-between">
        <button 
          onClick={onClose}
          className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-right flex items-center gap-4">
          <div>
            <h3 className="text-2xl font-black">المساعد الذكي ✨</h3>
            <p className="text-white/70 text-sm font-bold mt-1">مدعوم بالذكاء الاصطناعي</p>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl border border-white/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-orange" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a2 2 0 0 1 2 2v1h1a3 3 0 0 1 3 3v1h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h1V8a3 3 0 0 1 3-3h1V4a2 2 0 0 1 2-2zm0 2a1 1 0 0 0-1 1v1h2V5a1 1 0 0 0-1-1zm5 4H7v11h10V8zm-3 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
            </svg>
          </div>
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#f8f9fa] space-y-6 rtl">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {msg.role === 'ai' && (
              <div className="shrink-0 h-10 w-10 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a2 2 0 0 1 2 2v1h1a3 3 0 0 1 3 3v1h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h1V8a3 3 0 0 1 3-3h1V4a2 2 0 0 1 2-2zm0 2a1 1 0 0 0-1 1v1h2V5a1 1 0 0 0-1-1zm5 4H7v11h10V8zm-3 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
                </svg>
              </div>
            )}
            <div className={`p-5 rounded-3xl text-right max-w-[85%] ${msg.role === 'user' ? 'bg-brand-green text-white rounded-tr-none shadow-lg' : 'bg-white text-slate-700 rounded-tl-none shadow-sm border border-slate-100'}`}>
              <p className="whitespace-pre-wrap text-lg leading-relaxed font-medium">{msg.content}</p>
            </div>
          </div>
        ))}
        
        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="space-y-3 mt-4">
            <button className="w-full p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:bg-slate-50 transition-all group shadow-sm">
              <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM10 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM9 20a1 1 0 001 1h4a1 1 0 001-1V11a1 1 0 00-1-1H10a1 1 0 00-1 1v9z" />
                </svg>
              </div>
              <div className="text-right">
                <h4 className="font-black text-slate-800">التحدث لخدمة العملاء</h4>
                <p className="text-sm text-slate-500 font-bold">تواصل مباشرة مع أحد ممثلينا</p>
              </div>
            </button>
            <button className="w-full p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:bg-slate-50 transition-all group shadow-sm">
              <div className="h-10 w-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="text-right">
                <h4 className="font-black text-slate-800">تقديم شكوى أو بلاغ</h4>
                <p className="text-sm text-slate-500 font-bold">سجل شكواك وسيتم متابعتها فوراً</p>
              </div>
            </button>
          </div>
        )}

        {isLoading && (
          <div className="flex gap-4">
            <div className="shrink-0 h-10 w-10 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a2 2 0 0 1 2 2v1h1a3 3 0 0 1 3 3v1h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h1V8a3 3 0 0 1 3-3h1V4a2 2 0 0 1 2-2zm0 2a1 1 0 0 0-1 1v1h2V5a1 1 0 0 0-1-1zm5 4H7v11h10V8zm-3 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" /></svg>
            </div>
            <div className="p-5 rounded-3xl bg-white shadow-sm border border-slate-100 flex items-center gap-1 rounded-tl-none">
              <span className="w-2 h-2 bg-brand-green rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-2 h-2 bg-brand-green rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-2 h-2 bg-brand-green rounded-full animate-bounce"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
      <div className="p-6 bg-white border-t border-slate-100">
        <form onSubmit={handleSubmit} className="flex gap-3 flex-row-reverse">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اسأل الذكاء الاصطناعي..."
            disabled={isLoading}
            className="flex-1 px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-green/10 focus:border-brand-green transition-all disabled:opacity-50 text-right font-bold text-lg"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="bg-brand-green text-white w-14 h-14 rounded-2xl hover:bg-brand-green-light transition-all disabled:opacity-50 flex items-center justify-center shadow-lg shadow-brand-green/20 shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
