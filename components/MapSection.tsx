'use client';

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] w-full bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center animate-pulse gap-3">
      <div className="w-12 h-12 rounded-full bg-slate-200"></div>
      <div className="h-4 w-32 bg-slate-200 rounded"></div>
    </div>
  )
});

export default function MapSection() {
  return (
    <section id="maps" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Our Embassies Nationwide</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Find the nearest Egyptian embassy or consulate. We are here to support you globally with your administrative and consular needs.
          </p>
        </div>
        
        <div className="relative p-2 rounded-3xl bg-slate-50 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <DynamicMap />
        </div>
      </div>
    </section>
  );
}
