export default function AgencyPage() {
  const products = [
    { 
      name: "Iron Rods", 
      desc: "High-tensile steel for structural integrity.", 
      image: "/images/iron-rods.png" 
    },
    { 
      name: "Premium Cement", 
      desc: "Ghacem and Dangote 42.5R for maximum bonding.", 
      image: "/images/cement.png" 
    },
    { 
      name: "Floor & Wall Tiles", 
      desc: "Elegant porcelain and ceramic finishes.", 
      image: "/images/tiles.png" 
    },
    { 
      name: "Construction Steel", 
      desc: "Binding wires, mesh, and specialized steel.", 
      image: "/images/steel-mesh.png" 
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-2xl font-black tracking-tighter text-blue-900 leading-none">INTRIC AGENCY</span>
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 mt-1">Construction Supplies</span>
        </div>
        <a href="/pharmacy" className="text-xs font-bold border-2 border-emerald-500 text-emerald-600 px-4 py-2 rounded-full hover:bg-emerald-500 hover:text-white transition-all">
          GO TO PHARMACY
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 px-6 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-blue-400 font-bold uppercase tracking-[0.3em] text-xs mb-4">Quality Foundations</h2>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Building the Future of <span className="text-blue-500">Ghana.</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Your trusted partner for high-grade iron rods, cement, and architectural finishes. 
            We deliver strength to your site.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:32px_32px]"></div>
      </section>

      {/* Product Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h3 className="text-4xl font-black text-slate-900">Our Materials</h3>
            <p className="text-slate-500 mt-2">Certified supplies for residential and commercial projects.</p>
          </div>
          <div className="h-1 flex-1 bg-slate-100 mx-8 mb-4 hidden lg:block"></div>
          <span className="text-slate-400 font-mono text-sm tracking-widest uppercase">Inventory 2026</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div 
              key={p.name} 
              className="group relative h-[450px] rounded-[2rem] overflow-hidden shadow-xl bg-slate-200 transition-all duration-500 hover:-translate-y-2"
            >
              <img 
                src={p.image} 
                alt={p.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-2xl font-bold text-white mb-2">{p.name}</h4>
                <p className="text-slate-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {p.desc}
                </p>
                <div className="mt-4 w-10 h-1 bg-blue-500 rounded-full transition-all duration-300 group-hover:w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact & Map Card */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-white p-10 md:p-16 rounded-[3.5rem] shadow-2xl shadow-blue-900/5 flex flex-col md:flex-row items-center gap-12 border border-blue-50">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold mb-4 uppercase tracking-wider">
              Visit Us Today
            </div>
            <h3 className="text-3xl md:text-4xl font-black mb-4 text-slate-900 text-center md:text-left">Get a Professional Quote</h3>
            <p className="text-slate-500 text-lg">
              Located directly adjacent to the <strong>AirtelTigo Office</strong> in Ashaiman. 
              Open Monday to Saturday.
            </p>
          </div>
          
          <div className="flex flex-col gap-4 w-full md:w-72">
            <a 
              href="https://wa.me/23359982670" 
              className="group flex items-center justify-center gap-3 bg-blue-600 text-white px-8 py-5 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              <span>WhatsApp Us</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=AirtelTigo+Office+Ashaiman" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-slate-100 text-slate-700 px-8 py-5 rounded-2xl font-bold hover:bg-slate-200 transition-all"
            >
              📍 Open in Maps
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-sm font-medium italic">
            "Your partner in building quality lives."
          </p>
          <div className="flex gap-8">
            <a href="/" className="text-slate-400 hover:text-blue-600 text-sm font-bold transition-colors">HOME</a>
            <a href="/about" className="text-slate-400 hover:text-blue-600 text-sm font-bold transition-colors">ABOUT GROUP</a>
            <a href="/pharmacy" className="text-slate-400 hover:text-emerald-600 text-sm font-bold transition-colors">PHARMACY</a>
          </div>
          <p className="text-slate-300 text-xs">© {new Date().getFullYear()} INTRIC GROUP GHANA</p>
        </div>
      </footer>
    </div>
  );
}