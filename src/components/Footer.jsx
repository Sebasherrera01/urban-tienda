export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] px-8 py-16 text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 md:grid-cols-3">
        <div>
          <h3 className="text-[26px] font-extrabold">URBAN THREADS</h3>
          <p className="mt-4 text-[18px] leading-8 text-[#cfcfcf]">
            Redefiniendo el estilo urbano con diseños minimalistas y calidad premium.
          </p>
        </div>

        <div>
          <h4 className="text-[20px] font-bold uppercase">ENLACES</h4>
          <ul className="mt-4 space-y-3 text-[18px] text-[#cfcfcf]">
            <li>Inicio</li>
            <li>Productos</li>
            <li>Contacto</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[20px] font-bold uppercase">AYUDA</h4>
          <ul className="mt-4 space-y-3 text-[18px] text-[#cfcfcf]">
            <li>Guía de tallas</li>
            <li>Envíos</li>
            <li>Devoluciones</li>
            <li>FAQ</li>
          </ul>
        </div>
      </div>

      <p className="mt-14 text-center text-[16px] text-[#bdbdbd]">
        © 2024 Urban Threads. Todos los derechos reservados.
      </p>
    </footer>
  )
}