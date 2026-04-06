export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-64 h-64 bg-accent-500/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-sm text-brand-400">Plataforma ativa — vagas limitadas</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Criativos que <span className="gradient-text">vendem</span>.<br />
          Anúncios que <span className="gradient-text">escalam</span>.
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Gere criativos profissionais e automatize campanhas com IA. Pare de gastar tempo e dinheiro com testes que não convertem.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://wa.me/5500000000000?text=Quero%20começar%20com%20o%20SliveAds" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition glow-sm">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.01a9.815 9.815 0 01-5.031-1.478l-.36-.214-3.742.981.998-3.648-.235-.374A9.785 9.785 0 012.1 12.02C2.111 6.594 6.528 2.19 11.948 2.19c2.633 0 5.111 1.025 6.976 2.89a9.803 9.803 0 012.894 6.988c-.005 5.424-4.423 9.837-9.768 9.717zM12.05 0C5.397 0 .008 5.37.008 11.968a11.943 11.943 0 001.592 6.002l-1.572 5.74 5.866-1.54a11.956 11.956 0 005.875 1.49h.01C18.475 23.66 24.008 18.316 24 12.02 24 5.422 18.602 0 12.05 0z"/></svg>
            Falar no WhatsApp
          </a>
          <a href="#preco" className="inline-flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl text-lg transition">
            Ver planos
          </a>
        </div>

        <p className="mt-6 text-sm text-gray-500">Setup em 24h · Sem fidelidade · Suporte direto</p>
      </div>
    </section>
  )
}
