import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: 'Produto', href: '#produto' },
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Preço', href: '#preco' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
        <a href="#" className="text-xl font-bold gradient-text">SliveAds</a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-gray-600 hover:text-gray-900 transition">{l.label}</a>
          ))}
          <a href="#preco" className="text-sm font-semibold bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg transition">Começar agora</a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-600" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block text-gray-600 hover:text-gray-900 transition py-1">{l.label}</a>
          ))}
          <a href="#preco" onClick={() => setOpen(false)} className="block font-semibold text-center bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg transition">Começar agora</a>
        </div>
      )}
    </header>
  )
}
