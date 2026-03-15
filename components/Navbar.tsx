import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="absolute top-0 z-50 w-full bg-transparent p-4">
      <div className="container mx-auto flex items-center justify-between gap-4">
        {/* Navigation - Left Side (Login) */}
        <div className="flex items-center gap-6">
          <Link 
            href="/login" 
            className="bg-brand-orange hover:bg-brand-orange-hover text-slate-900 font-bold px-8 py-4 rounded-full shadow-lg transition-all text-lg"
          >
            تسجيل الدخول
          </Link>
          
          <nav className="hidden xl:flex items-center gap-8 text-white">
            <Link href="#" className="hover:text-brand-orange transition-colors font-bold text-lg">المركز الإعلامي</Link>
            <div className="flex items-center gap-1 cursor-pointer group">
              <span className="hover:text-brand-orange transition-colors font-bold text-lg">كيف يمكننا مساعدتك</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </nav>
        </div>

        {/* Right Side Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-white">
          <Link href="#" className="hover:text-brand-orange transition-colors font-bold text-lg">وحدة رعاية المصريين في الخارج</Link>
          <div className="flex items-center gap-1 cursor-pointer group">
            <span className="hover:text-brand-orange transition-colors font-bold text-lg">رعاية المصريين في الخارج</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          <div className="flex items-center gap-1 cursor-pointer group">
            <span className="hover:text-brand-orange transition-colors font-bold text-lg">السياسة الخارجية</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          <Link href="#" className="hover:text-brand-orange transition-colors font-bold text-lg">عن الوزارة</Link>
        </nav>
      </div>
    </header>
  );
}
