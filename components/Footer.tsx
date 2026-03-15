import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-green text-white pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 text-right">
          
          {/* Brand & Social */}
          <div className="space-y-8 flex flex-col items-end">
            <div className="flex items-center gap-6">
              <div className="text-right">
                <h3 className="text-2xl font-black leading-tight">جمهورية مصر العربية</h3>
                <p className="text-lg font-bold text-white/70 mt-2">وزارة الخارجية والتعاون الدولي والمصريين في الخارج</p>
              </div>
              <div className="relative w-32 h-32 bg-white rounded-full p-4 shadow-2xl flex items-center justify-center">
                <Image 
                  src="/crest.png" 
                  alt="Egyptian Crest" 
                  width={100} 
                  height={100} 
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-lg font-medium text-white/60 leading-relaxed max-w-sm">
              نعمل على رعاية مصالح مصر والمصريين في الخارج، وتعزيز علاقات مصر الدولية.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="bg-white/10 hover:bg-brand-orange hover:text-slate-900 p-4 rounded-2xl transition-all shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </Link>
              <Link href="#" className="bg-white/10 hover:bg-brand-orange hover:text-slate-900 p-4 rounded-2xl transition-all shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </Link>
              <Link href="#" className="bg-white/10 hover:bg-brand-orange hover:text-slate-900 p-4 rounded-2xl transition-all shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/></svg>
              </Link>
              <Link href="#" className="bg-white/10 hover:bg-brand-orange hover:text-slate-900 p-4 rounded-2xl transition-all shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-end">
            <h4 className="text-2xl font-black mb-10 border-b-4 border-brand-orange pb-2">روابط سريعة</h4>
            <ul className="space-y-6">
              {[
                { name: 'الخدمات الإلكترونية', icon: '→' },
                { name: 'دليل التأشيرات', icon: '→' },
                { name: 'قائمة البعثات', icon: '→' },
                { name: 'الأسئلة الشائعة', icon: '→' }
              ].map((link) => (
                <li key={link.name}>
                  <Link href="#" className="flex items-center justify-end gap-3 text-lg font-bold text-white/70 hover:text-brand-orange transition-colors group">
                    {link.name}
                    <span className="text-brand-orange group-hover:translate-x-[-4px] transition-transform">{link.icon}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-end">
            <h4 className="text-2xl font-black mb-10 border-b-4 border-brand-orange pb-2">تواصل معنا</h4>
            <ul className="space-y-8">
              <li className="flex items-center justify-end gap-4 group">
                <div className="text-right">
                  <p className="text-lg font-bold">مبنى وزارة الخارجية، كورنيش النيل، ماسبيرو، القاهرة</p>
                </div>
                <div className="bg-white/10 p-3 rounded-xl border border-white/20 text-brand-orange group-hover:bg-brand-orange group-hover:text-slate-900 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </li>
              <li className="flex items-center justify-end gap-4 group">
                <p className="text-lg font-bold" dir="ltr">+20 2 2574 9800</p>
                <div className="bg-white/10 p-3 rounded-xl border border-white/20 text-brand-orange group-hover:bg-brand-orange group-hover:text-slate-900 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
              </li>
              <li className="flex items-center justify-end gap-4 group">
                <p className="text-lg font-bold">info@mfa.gov.eg</p>
                <div className="bg-white/10 p-3 rounded-xl border border-white/20 text-brand-orange group-hover:bg-brand-orange group-hover:text-slate-900 transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-end">
            <h4 className="text-2xl font-black mb-10 border-b-4 border-brand-orange pb-2">النشرة الإخبارية</h4>
            <p className="text-lg font-bold text-white/70 mb-8 max-w-[250px]">اشترك لتصلك آخر أخبار وقرارات الوزارة والبعثات بالخارج.</p>
            <form className="w-full space-y-4">
              <input 
                type="email" 
                placeholder="البريد الإلكتروني" 
                className="w-full bg-white/5 border border-white/20 rounded-2xl px-6 py-4 text-white text-right font-bold focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
              />
              <button className="w-full bg-brand-orange hover:bg-brand-orange-hover text-slate-900 font-black py-4 rounded-2xl transition-all shadow-xl text-xl">
                اشتراك
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row-reverse items-center justify-between gap-8">
          <p className="text-lg font-bold text-white/50 flex items-center gap-3">
            جميع الحقوق محفوظة للحكومة المصرية © 2026
            <Image src="/crest.png" alt="Crest Small" width={24} height={24} className="opacity-50 grayscale" />
          </p>
          <div className="flex gap-10 text-white/50 font-bold text-lg">
            <Link href="#" className="hover:text-brand-orange transition-colors">سياسة الخصوصية</Link>
            <Link href="#" className="hover:text-brand-orange transition-colors">شروط الاستخدام</Link>
            <Link href="#" className="hover:text-brand-orange transition-colors">إمكانية الوصول</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
