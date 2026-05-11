export default function XYTRONLanding() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,115,0,0.25),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(0,140,255,0.2),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(140,0,255,0.18),transparent_35%)]" />

      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-sm">
        <div>
          <h1 className="text-3xl font-black tracking-[0.3em] text-orange-400 drop-shadow-[0_0_12px_rgba(255,115,0,0.8)]">
            XYTRON
          </h1>
          <p className="text-xs text-zinc-400 tracking-[0.25em] mt-1">
            TECH • GAMING • RGB
          </p>
        </div>

        <div className="hidden md:flex gap-6 text-sm text-zinc-300">
          <a href="#productos" className="hover:text-orange-400 transition">Productos</a>
          <a href="#gaming" className="hover:text-cyan-400 transition">Gaming</a>
          <a href="#contacto" className="hover:text-purple-400 transition">Contacto</a>
        </div>
      </header>

      <section className="relative z-10 px-8 py-24 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-300 text-sm mb-6 shadow-[0_0_25px_rgba(255,115,0,0.25)]">
            ⚡ Tecnología de otro nivel
          </div>

          <h2 className="text-5xl md:text-7xl font-black leading-none mb-8">
            PCs Gamer
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-cyan-400 to-purple-500 animate-pulse">
              Componentes RGB
            </span>
          </h2>

          <p className="text-zinc-400 text-lg leading-relaxed max-w-xl mb-10">
            Equipos gamer, hardware, periféricos y tecnología premium.
            Diseño minimalista, rendimiento extremo y estética RGB.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-400 transition font-bold shadow-[0_0_30px_rgba(255,115,0,0.5)]">
              Cotizar Ahora
            </button>

            <button className="px-8 py-4 rounded-2xl border border-cyan-500/40 hover:border-cyan-400 hover:bg-cyan-500/10 transition font-bold text-cyan-300 shadow-[0_0_25px_rgba(0,180,255,0.15)]">
              Ver Productos
            </button>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute w-80 h-80 bg-orange-500/20 blur-3xl rounded-full" />
          <div className="absolute w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full translate-x-16 translate-y-16" />

          <div className="relative w-full max-w-lg rounded-[2rem] border border-white/10 bg-zinc-900/60 backdrop-blur-xl p-8 shadow-[0_0_60px_rgba(0,0,0,0.8)]">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-zinc-950 to-zinc-900 border border-white/10 flex items-center justify-center overflow-hidden">
              <div className="w-56 h-56 rounded-3xl bg-gradient-to-br from-orange-500 via-cyan-500 to-purple-600 animate-pulse shadow-[0_0_80px_rgba(255,115,0,0.4)] flex items-center justify-center text-6xl font-black tracking-[0.2em]">
                X
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="productos" className="relative z-10 px-8 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black mb-4">Productos Destacados</h3>
          <p className="text-zinc-400">Tecnología premium para setup gamer y profesional</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: 'PC GAMER',
              color: 'from-orange-500 to-red-500',
              desc: 'Equipos optimizados para gaming competitivo.'
            },
            {
              title: 'GPUs RTX',
              color: 'from-cyan-500 to-blue-600',
              desc: 'Tarjetas gráficas de alto rendimiento.'
            },
            {
              title: 'AUDIO PRO',
              color: 'from-purple-500 to-fuchsia-600',
              desc: 'Headsets, micrófonos y streaming.'
            },
            {
              title: 'RGB SETUP',
              color: 'from-yellow-500 to-orange-600',
              desc: 'Periféricos y accesorios premium.'
            }
          ].map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-white/10 bg-zinc-900/50 p-6 hover:border-orange-500/40 transition-all hover:-translate-y-2"
            >
              <div className={`h-40 rounded-2xl bg-gradient-to-br ${item.color} mb-6 shadow-[0_0_35px_rgba(255,255,255,0.08)]`} />

              <h4 className="text-2xl font-black mb-3">{item.title}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="gaming" className="relative z-10 px-8 py-20 max-w-7xl mx-auto">
        <div className="rounded-[2rem] border border-white/10 bg-zinc-900/50 backdrop-blur-xl p-10 text-center overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,115,0,0.12),transparent_60%)]" />

          <div className="relative z-10">
            <h3 className="text-5xl font-black mb-6">
              Tu Setup.
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-cyan-400 to-purple-500">
                Tu Estilo.
              </span>
            </h3>

            <p className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
              Armamos configuraciones personalizadas para gaming,
              streaming, edición y productividad extrema.
            </p>

            <button className="px-10 py-5 rounded-2xl bg-gradient-to-r from-orange-500 via-cyan-500 to-purple-600 font-black text-lg shadow-[0_0_50px_rgba(0,180,255,0.35)] hover:scale-105 transition-transform">
              Solicitar Cotización
            </button>
          </div>
        </div>
      </section>

      <footer id="contacto" className="relative z-10 border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-2xl font-black tracking-[0.25em] text-orange-400">
              XYTRON
            </h4>
            <p className="text-zinc-500 mt-2">Tecnología • Gaming • Performance</p>
          </div>

          <div className="flex gap-4">
            <a
              href="#"
              className="px-6 py-3 rounded-xl border border-white/10 hover:border-orange-500/40 hover:bg-orange-500/10 transition"
            >
              Instagram
            </a>

            <a
              href="#"
              className="px-6 py-3 rounded-xl border border-white/10 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
export default function Home() {
  return (
    <main
 
     style={{
        background: "#0a0a0a",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          background: "linear-gradient(90deg,#ff6600,#8b5cf6,#00ffff)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      >
        XYTRON
      </h1>

      <p style={{ color: "#999", marginTop: "20px" }}>
        Tecnología • Gaming • RGB
      </p>
    </main>
  );
}
