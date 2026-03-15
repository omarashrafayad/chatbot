interface HeroProps {
  onToggleChat: () => void;
}

export default function Hero({ onToggleChat }: HeroProps) {
  return (
    <section id="home" className="relative h-screen min-h-[800px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ backgroundImage: 'url("/hero-bg.png")' }}
      />
      <div className="absolute inset-0 z-10 bg-black/40" />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-20 mt-20">
        <div className="max-w-4xl mr-auto text-right">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight drop-shadow-xl">
            بوابة المصريين بالخارج
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 mb-12 leading-relaxed max-w-2xl font-medium drop-shadow-md">
            نخدمكم أينما كنتم. نسخر كافة الإمكانات التكنولوجية لتسهيل إجراءاتكم القنصلية.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-start">
            <button 
              className="w-full sm:w-auto px-12 py-5 bg-brand-orange hover:bg-brand-orange-hover text-slate-900 font-black rounded-full shadow-2xl transition-all flex items-center justify-center gap-3 text-2xl group"
            >
              ابدأ الخدمة الآن
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:translate-x-[-4px] transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <button className="w-full sm:w-auto px-12 py-5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full border-2 border-white/30 backdrop-blur-md transition-all flex items-center justify-center gap-3 text-2xl group">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white fill-white" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              فيديو تعريفي
            </button>
          </div>
        </div>
      </div>

      {/* Vertical Smart Assistant Tab */}
      <div 
        onClick={onToggleChat}
        className="absolute bottom-1/2 translate-y-1/2 left-0 z-30 flex flex-col items-center gap-4 bg-brand-green py-8 px-4 rounded-r-3xl border-y border-r border-white/10 cursor-pointer hover:bg-brand-green-light transition-all shadow-2xl group"
      >
        <div className="bg-brand-orange p-3 rounded-2xl group-hover:scale-110 transition-transform shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-green" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a2 2 0 0 1 2 2v1h1a3 3 0 0 1 3 3v1h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h1V8a3 3 0 0 1 3-3h1V4a2 2 0 0 1 2-2zm0 2a1 1 0 0 0-1 1v1h2V5a1 1 0 0 0-1-1zm5 4H7v11h10V8zm-3 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
          </svg>
        </div>
        <span className="[writing-mode:vertical-rl] text-white font-black text-2xl tracking-widest py-4">
          المساعد الذكي
        </span>
      </div>
    </section>
  );
}
