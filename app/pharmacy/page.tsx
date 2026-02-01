export default function PharmacyPage() {
  const services = [
    { 
      name: "Prescriptions", 
      desc: "Licensed dispensing and medication management.", 
      image: "/images/service-prescription.jpg" 
    },
    { 
      name: "OTC Medicine", 
      desc: "Essential health and wellness retail products.", 
      image: "/images/service-otc.jpg" 
    },
    { 
      name: "Consultation", 
      desc: "Private professional medical advice.", 
      image: "/images/service-consult.jpg" 
    },
    { 
      name: "First Aid", 
      desc: "Emergency kits and supplies.", 
      image: "/images/service-firstaid.jpg" 
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100">
      
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/mca.jpg" 
            alt="Intric Pharmacy" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent"></div>
        </div>

        {/* Integrated Navigation */}
        <nav className="relative z-20 max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-white leading-none">
              INTRIC <span className="text-emerald-500">PHARMACY</span>
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-emerald-400 mt-1">
              Healthcare Division
            </span>
          </div>
          <div className="flex items-center gap-10">
            <a href="/" className="text-[10px] font-black uppercase tracking-widest text-white/80 hover:text-emerald-400 transition-colors">
              Group Home
            </a>
            <a href="/agency" className="border border-white/30 text-white px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:border-blue-600 transition-all">
              Construction Division
            </a>
          </div>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-6 h-[calc(100%-100px)] grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-12 bg-emerald-500"></span>
              <span className="text-emerald-400 font-black tracking-[0.4em] text-[10px] uppercase">Reliable & Genuine</span>
            </div>
            <h1 className="text-6xl md:text-[5.5rem] font-black text-white leading-[0.9] mb-8 tracking-tighter">
              Quality Care.<br />
              <span className="text-emerald-500 font-light italic">Healthy Lives.</span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed font-light max-w-lg">
              Visit our Ashaiman branch for professional pharmaceutical services, genuine medications, and expert health consultations.
            </p>
          </div>

          <div className="flex lg:justify-end">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-[3rem] w-full max-w-md shadow-2xl">
              <span className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4 block text-center">Inquiry Hub</span>
              <h3 className="text-3xl font-bold text-white text-center mb-6">Need assistance?</h3>
              <p className="text-slate-300 text-center mb-8 text-sm">Our licensed pharmacists are online to help you with prescriptions and health advice.</p>
              <a href="https://wa.me/23359982670" className="flex items-center justify-center gap-3 bg-emerald-600 text-white w-full py-5 rounded-2xl font-black hover:bg-emerald-500 transition-all shadow-xl uppercase tracking-widest text-xs">
                <span>Talk to a Pharmacist</span>
                <span className="text-lg">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex items-center justify-between">
            <div className="max-w-md">
              <span className="text-emerald-600 font-black tracking-[0.4em] text-[10px] uppercase">Services</span>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter mt-2 leading-none">Our Expertise</h2>
            </div>
            <div className="hidden md:block h-[1px] flex-1 bg-slate-100 ml-12"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.name} className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-xl bg-slate-900 transition-all duration-500 hover:-translate-y-2">
                <img src={s.image} alt={s.name} className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-2xl font-black text-white mb-2 leading-tight">{s.name}</h3>
                  <p className="text-slate-300 text-sm leading-snug opacity-0 group-hover:opacity-100 transition-opacity duration-300">{s.desc}</p>
                  <div className="mt-4 h-1 w-8 bg-emerald-500 rounded-full transition-all duration-300 group-hover:w-full"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Map Section */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <span className="text-emerald-600 font-black tracking-[0.4em] text-[10px] uppercase tracking-widest">Visit Us</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter mt-1">Our Location</h2>
          </div>
          <div className="w-full h-[350px] rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.686523992019!2d-0.037326!3d5.7086078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf91ca8d58bd37%3A0x2ac013612141d3c1!2sIntric%20Pharmacy%20Limited!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto py-20 px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <h4 className="text-xl font-black text-slate-900 mb-4">Intric Pharmacy</h4>
              <p className="text-slate-500 text-sm leading-relaxed">Dedicated to providing high-quality healthcare to the Ashaiman community.</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Branch Location</span>
              <p className="text-sm font-bold">GB-035-6363 Lebanon Zone 5</p>
              <p className="text-sm text-slate-500">Ashaiman-Tema, Ghana</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Contact</span>
              <p className="text-sm font-bold">+233 24 381 2024</p>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-slate-200 text-center">
            <p className="text-slate-400 text-[10px] font-black tracking-[0.6em] uppercase">© {new Date().getFullYear()} Intric Group Ghana</p>
          </div>
        </div>
      </footer>
    </div>
  );
}