export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-60 animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[40%] bg-emerald-50 rounded-full blur-[100px] opacity-50"></div>
      </div>

      {/* Main Header with Logo */}
      <header className="relative z-10 py-12 md:py-24 px-6 text-center flex flex-col items-center">
        <div className="mb-10 transform hover:scale-105 transition-transform duration-500">
          <img 
            src="/images/intric-logo.jpg" 
            alt="Intric Group Logo" 
            className="h-28 md:h-36 w-auto object-contain drop-shadow-2xl"
          />
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 mb-6 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-800 to-slate-600">
          INTRIC GROUP
        </h1>
        
        <div className="flex items-center gap-6 mb-10">
          <div className="w-16 h-1.5 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.4)]"></div>
          <div className="w-3 h-3 bg-slate-200 rounded-full"></div>
          <div className="w-16 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.4)]"></div>
        </div>

        <p className="text-2xl md:text-3xl text-slate-500 max-w-3xl mx-auto font-light leading-tight">
          Strength in <span className="text-blue-600 font-bold">Construction</span>. 
          <span className="text-slate-200 mx-4">/</span> 
          Excellence in <span className="text-emerald-600 font-bold">Healthcare</span>.
        </p>
      </header>

      {/* Business Selection Grid */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Agency Card */}
          <div className="group relative overflow-hidden rounded-[4rem] bg-slate-900 h-[650px] shadow-2xl transition-all duration-700 hover:-translate-y-4 hover:shadow-blue-500/10">
            <img 
              src="/images/agency-bg.png" 
              alt="Construction Agency" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-[2000ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
            
            <div className="absolute inset-0 p-16 flex flex-col justify-end">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[1px] bg-blue-400"></span>
                <span className="text-blue-400 font-black tracking-[0.4em] text-[10px] uppercase">Division 01</span>
              </div>
              <h2 className="text-6xl font-black text-white mb-6 leading-none tracking-tighter">Intric<br/>Agency</h2>
              <p className="text-slate-300 mb-10 max-w-xs text-lg font-light leading-relaxed">
                Ghana's trusted source for premium iron rods, cement, tiles, and specialized steel.
              </p>
              <a href="/agency" className="inline-flex items-center justify-center bg-blue-600 text-white px-10 py-5 rounded-3xl font-black hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-xl">
                EXPLORE SUPPLIES
              </a>
            </div>
          </div>

          {/* Pharmacy Card */}
          <div className="group relative overflow-hidden rounded-[4rem] bg-slate-900 h-[650px] shadow-2xl transition-all duration-700 hover:-translate-y-4 hover:shadow-emerald-500/10">
            <img 
              src="/images/pharmacy-bg.png" 
              alt="Pharmacy" 
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-[2000ms]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent"></div>
            
            <div className="absolute inset-0 p-16 flex flex-col justify-end">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[1px] bg-emerald-400"></span>
                <span className="text-emerald-400 font-black tracking-[0.4em] text-[10px] uppercase">Division 02</span>
              </div>
              <h2 className="text-6xl font-black text-white mb-6 leading-none tracking-tighter">Intric<br/>Pharmacy</h2>
              <p className="text-slate-300 mb-10 max-w-xs text-lg font-light leading-relaxed">
                Providing quality healthcare, professional consultation, and essential medicine.
              </p>
              <a href="/pharmacy" className="inline-flex items-center justify-center bg-emerald-600 text-white px-10 py-5 rounded-3xl font-black hover:bg-white hover:text-emerald-600 transition-all duration-300 shadow-xl">
                VISIT PHARMACY
              </a>
            </div>
          </div>
        </div>

        {/* Sophisticated About Section */}
        <section className="mt-40 mb-20 text-center max-w-5xl mx-auto px-6 relative">
          {/* Decorative flourish */}
          <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 text-slate-50 text-9xl font-black -z-10 select-none opacity-40">
            QUALITY
          </div>
          
          <div className="inline-block px-5 py-2 bg-slate-50 border border-slate-100 rounded-full mb-10">
            <span className="text-[10px] uppercase tracking-[0.5em] font-black text-slate-400">Corporate Legacy</span>
          </div>
          
          <h3 className="text-5xl md:text-7xl font-light text-slate-900 mb-12 tracking-tighter leading-tight">
            A Tradition of <span className="font-black italic underline decoration-blue-600/20 underline-offset-8">Reliability.</span>
          </h3>

          <div className="space-y-10">
            <p className="text-2xl md:text-3xl text-slate-600 leading-snug font-light max-w-4xl mx-auto">
              With our main office at <span className="text-slate-900 font-bold border-b-4 border-blue-100">Ashaiman</span> and multiple branches across Ghana, 
              Intric Group serves Ghanaians with dual expertise in 
              <span className="text-blue-600 font-bold"> Construction</span> and 
              <span className="text-emerald-600 font-bold"> Healthcare</span>.
            </p>
            
            <div className="relative py-8">
              <p className="text-xl text-slate-400 italic max-w-2xl mx-auto leading-relaxed relative z-10">
                "We believe that a strong nation is built on solid foundations and a healthy people."
              </p>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 text-6xl text-slate-100 font-serif">“</div>
            </div>
          </div>

          <div className="mt-16">
            <a href="/about" className="group relative inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-slate-900 overflow-hidden py-2">
              About Us
              <div className="flex flex-col overflow-hidden h-4">
                <span className="block w-12 h-[2px] bg-slate-900 transition-all duration-500 group-hover:translate-x-20"></span>
                <span className="block w-12 h-[2px] bg-blue-600 transition-all duration-500 -translate-x-20 group-hover:translate-x-0"></span>
              </div>
            </a>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <footer className="relative z-10 bg-slate-950 py-20 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <p className="text-slate-500 text-[10px] font-black tracking-[0.6em] mb-6 uppercase">Intric Group Ghana</p>
          <div className="w-10 h-[1px] bg-slate-800 mx-auto mb-6"></div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-slate-600 text-[10px] font-bold tracking-widest uppercase">
            <span>Ashaiman, Greater Accra</span>
            <span className="hidden md:block opacity-20">•</span>
            <span>© {new Date().getFullYear()} All Rights Reserved</span>
          </div>
        </div>
      </footer>
    </div>
  );
}