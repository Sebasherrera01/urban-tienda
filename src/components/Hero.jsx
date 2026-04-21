export default function Hero() {
  return (
    <section
      id="inicio"
      className="scroll-mt-24 flex min-h-[660px] items-center justify-center px-6 text-center"
      style={{
        background:
          "linear-gradient(90deg, #1a1a1a 0%, #2b2b2b 50%, #1a1a1a 100%)",
      }}
    >
      <div className="max-w-[1100px]">
        <h2 className="text-[64px] font-bold leading-none text-white md:text-[60px]">
          ESTILO URBANO
        </h2>

        <h2 className="text-[64px] font-bold leading-none text-[#f4b321] md:text-[55px]">
          REDEFINIDO
        </h2>

        <p className="mx-auto mt-8 max-w-[980px] text-[24px] text-white">
          Descubre nuestra colección exclusiva de ropa urbana minimalista
        </p>

        <a
          href="#productos"
          className="mt-10 inline-block bg-[#f5a000] px-10 py-6 text-[18px] font-bold text-black"
        >
          EXPLORAR COLECCIÓN
        </a>
      </div>
    </section>
  )
}