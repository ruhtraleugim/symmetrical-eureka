export default function Benefits() {
  const benefits = [
    { value: '10x', label: 'Mais rápido para otimizar anúncios' },
    { value: '24h', label: 'Setup completo e rodando' },
    { value: '3x', label: 'Mais conversões com revitalização' },
    { value: '0', label: 'Experiência prévia necessária' },
  ]

  const list = [
    'Pare de jogar dinheiro fora com anúncios que não vendem mais',
    'Revitalize o que já existe ao invés de começar do zero',
    'Automatize pausas e otimizações com IA',
    'Escale campanhas sem aumentar sua equipe',
    'Foque em estratégia, a plataforma executa',
    'Resultados visíveis já na primeira semana',
  ]

  return (
    <section id="beneficios" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Resultados reais, <span className="gradient-text">sem enrolação</span></h2>
            <p className="text-gray-500 text-lg">SliveAds resolve o que mais trava seu crescimento: anúncios que pararam de performar e gestão manual de campanhas.</p>

            <ul className="mt-8 space-y-4">
              {list.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {benefits.map((b) => (
              <div key={b.label} className="bg-violet-50 border border-violet-100 rounded-2xl p-6 text-center">
                <div className="text-3xl md:text-4xl font-extrabold gradient-text">{b.value}</div>
                <div className="text-sm text-gray-500 mt-1">{b.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
