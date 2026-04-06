export default function Pricing() {
  return (
    <section id="preco" className="py-20 px-6">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold">Simples e <span className="gradient-text">direto ao ponto</span></h2>
          <p className="mt-4 text-gray-400">Sem surpresas. Sem fidelidade. Cancele quando quiser.</p>
        </div>

        <div className="bg-white/5 border border-brand-500/30 rounded-2xl p-8 md:p-10 glow-lg relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <span className="bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full">MAIS ESCOLHIDO</span>
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-sm">Setup inicial</p>
            <div className="mt-2 flex items-baseline justify-center gap-1">
              <span className="text-sm text-gray-500">R$</span>
              <span className="text-5xl font-extrabold text-white">200</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Pagamento único · Teste incluído</p>
          </div>

          <ul className="mt-8 space-y-3">
            {[
              'Configuração completa da conta',
              'Até 20 criativos profissionais',
              'Automação de campanhas ativa',
              'Dashboard de resultados',
              'Suporte direto por WhatsApp',
              'Sem fidelidade — cancele quando quiser',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="text-gray-300 text-sm">{item}</span>
              </li>
            ))}
          </ul>

          <a href="https://wa.me/5500000000000?text=Quero%20o%20setup%20do%20SliveAds" target="_blank" rel="noopener noreferrer" className="mt-8 block w-full bg-green-500 hover:bg-green-400 text-white font-bold text-center px-8 py-4 rounded-xl text-lg transition">
            Quero começar agora
          </a>
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">Ainda com dúvidas? Fale conosco no WhatsApp sem compromisso.</p>
      </div>
    </section>
  )
}
