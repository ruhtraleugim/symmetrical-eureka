export default function Proof() {
  const items = [
    { text: '"Em 7 dias meus anúncios parados voltaram a gerar 3x mais cliques."', author: 'Loja de moda — SP' },
    { text: '"Revitalizamos 40 anúncios em uma tarde. Antes levava 2 semanas."', author: 'E-commerce de suplementos' },
    { text: '"O setup demorou menos do que uma reunião com agência."', author: 'Infoprodutor — RJ' },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Quem usa, <span className="gradient-text">comprova</span></h2>
        </div>

        <div className="space-y-4">
          {items.map((item, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
              <p className="text-gray-700 text-lg italic">{item.text}</p>
              <p className="text-sm text-gray-400 mt-3 font-medium">{item.author}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-extrabold text-gray-900">500+</div>
            <div className="text-xs text-gray-500 mt-1">Anúncios revitalizados/mês</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-gray-900">95%</div>
            <div className="text-xs text-gray-500 mt-1">Satisfação dos clientes</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-gray-900">24h</div>
            <div className="text-xs text-gray-500 mt-1">Tempo médio de setup</div>
          </div>
        </div>
      </div>
    </section>
  )
}
