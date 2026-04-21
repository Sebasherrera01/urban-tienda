export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[rgba(34,34,34,0.85)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-10 py-6">
        <h1 className="text-[20px] font-extrabold tracking-[1px]">
          URBAN THREADS
        </h1>

        <nav className="flex gap-14 text-[18px] font-semibold">
          <a href="#inicio" className="hover:text-[#f4b321]">Inicio</a>
          <a href="#productos" className="hover:text-[#f4b321]">Productos</a>
          <a href="#contacto" className="hover:text-[#f4b321]">Contacto</a>
        </nav>
      </div>
    </header>
  )
}