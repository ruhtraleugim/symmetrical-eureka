export default function Proof() {
  const items = [
    { text: '"Em 7 dias já tinha 3x mais cliques que no mês anterior com agência."', author: 'Loja de moda — SP' },
    { text: '"Criei 40 criativos em uma tarde. Antes levava 2 semanas."', author: 'E-commerce de suplementos' },
    { text: '"O setup demorou menos do que uma reunião com agência."', author: 'Infoprodutor — RJ' },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold">Quem usa, <span className="gradient-text">comprova</span></h2>
        </div>

        <div className="space-y-4">
          {items.map((item, i) => (
            <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-6 md:p-8">
              <p className="text-gray-200 text-lg italic">{item.text}</p>
              <p className="text-sm text-gray-500 mt-3 font-medium">{item.author}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-extrabold text-white">500+</div>
            <div className="text-xs text-gray-500 mt-1">Criativos gerados/mês</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">95%</div>
            <div className="text-xs text-gray-500 mt-1">Satisfação dos clientes</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">24h</div>
            <div className="text-xs text-gray-500 mt-1">Tempo médio de setup</div>
          </div>
        </div>
      </div>
    </section>
  )
}
