export default function Pricing() {
  return (
    <section id="preco" className="py-20 px-6 bg-white">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Simples e <span className="gradient-text">direto ao ponto</span></h2>
          <p className="mt-4 text-gray-500">Sem surpresas. Sem fidelidade. Cancele quando quiser.</p>
        </div>

        <div className="bg-white border-2 border-violet-500 rounded-2xl p-8 md:p-10 glow-lg relative overflow-hidden shadow-xl shadow-violet-500/10">
          <div className="absolute top-4 right-4">
            <span className="bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full">MAIS ESCOLHIDO</span>
          </div>

          <div className="text-center">
            <p className="text-gray-500 text-sm">Setup inicial</p>
            <div className="mt-2 flex items-baseline justify-center gap-2">
              <span className="text-lg text-gray-400 line-through">R$ 350</span>
            </div>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-sm text-gray-500">R$</span>
              <span className="text-5xl font-extrabold text-gray-900">197</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Pagamento único · Teste incluído</p>
          </div>

          <ul className="mt-8 space-y-3">
            {[
              'Configuração completa da conta',
              'Revitalização de até 20 anúncios',
              'Automação de campanhas ativa',
              'Dashboard de resultados',
              'Suporte direto por WhatsApp',
              'Sem fidelidade — cancele quando quiser',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <svg className="w-5 h-5 text-green-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="text-gray-700 text-sm">{item}</span>
              </li>
            ))}
          </ul>

          <a href="https://wa.me/5561994087889?text=Quero%20o%20setup%20do%20SliveAds" target="_blank" rel="noopener noreferrer" className="mt-8 block w-full bg-green-500 hover:bg-green-600 text-white font-bold text-center px-8 py-4 rounded-xl text-lg transition shadow-lg shadow-green-500/20">
            Quero começar agora
          </a>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">Ainda com dúvidas? Fale conosco no WhatsApp sem compromisso.</p>
      </div>
    </section>
  )
}
