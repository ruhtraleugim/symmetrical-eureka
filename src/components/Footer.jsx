export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-lg font-bold gradient-text">SliveAds</span>
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} SliveAds. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
