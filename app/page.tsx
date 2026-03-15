'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ChatBot from '../components/ChatBot';
import MapSection from '../components/MapSection';
import SupportForm from '../components/SupportForm';
import Footer from '../components/Footer';

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero onToggleChat={() => setIsChatOpen(true)} />
        
        {/* Quick Services Placeholder */}
        {/* <section id="services" className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16 text-right">
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">الخدمات الأساسية</h2>
              <p className="text-slate-600 max-w-2xl ml-auto text-xl font-medium">
                وصول سريع لأهم المنصات والخدمات للمصريين المقيمين بالخارج.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white border text-right border-slate-200 p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(30,77,60,0.1)] transition-all group border-b-8 border-b-transparent hover:border-b-brand-green">
                <div className="w-20 h-20 bg-brand-green/10 rounded-3xl flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors mb-8">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 3v4a1 1 0 0 0 1 1h4" /><path d="M18 17h-7a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h4l5 5v7a2 2 0 0 1 -2 2z" /><path d="M16 17v2a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h2" /></svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">تجديد جواز السفر</h3>
                <p className="text-slate-600 mb-8 text-lg font-medium leading-relaxed">تتبع واطلب تجديد جواز سفرك بسهولة مباشرة من هاتفك الذكي.</p>
                <button className="text-brand-green font-black text-lg hover:underline flex items-center gap-2">المزيد ←</button>
              </div>
              
              <div className="bg-white border text-right border-slate-200 p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(30,77,60,0.1)] transition-all group border-b-8 border-b-transparent hover:border-b-brand-green">
                <div className="w-20 h-20 bg-brand-green/10 rounded-3xl flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors mb-8">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" /><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /></svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">الإعفاء من التجنيد</h3>
                <p className="text-slate-600 mb-8 text-lg font-medium leading-relaxed">قم بمعالجة نماذج الإعفاء العسكري الخاص بك عبر الإنترنت وفقاً لأحدث اللوائح.</p>
                <button className="text-brand-green font-black text-lg hover:underline flex items-center gap-2">المزيد ←</button>
              </div>
              
              <div className="bg-white border text-right border-slate-200 p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(30,77,60,0.1)] transition-all group border-b-8 border-b-transparent hover:border-b-brand-green">
                <div className="w-20 h-20 bg-brand-green/10 rounded-3xl flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors mb-8">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><rect x="3" y="5" width="18" height="14" rx="3" /><line x1="3" y1="10" x2="21" y2="10" /><line x1="7" y1="15" x2="7.01" y2="15" /><line x1="11" y1="15" x2="13" y2="15" /></svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">السجل المدني</h3>
                <p className="text-slate-600 mb-8 text-lg font-medium leading-relaxed">اطلب شهادات الميلاد وبطاقات الهوية الوطنية والسجلات العائلية المسلمة لسفارتك.</p>
                <button className="text-brand-green font-black text-lg hover:underline flex items-center gap-2">المزيد ←</button>
              </div>
            </div>
          </div>
        </section> */}

        <MapSection />
        {/* <SupportForm /> */}
      </main>
      
      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <Footer />
    </div>
  );
}
