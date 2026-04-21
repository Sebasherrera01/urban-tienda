export default function Features() {
  const items = [
    {
      icon: "✦",
      title: "DISEÑO ÚNICO",
      text: "Piezas exclusivas con estética urbana y minimalista",
    },
    {
      icon: "◉",
      title: "CALIDAD PREMIUM",
      text: "Materiales de alta calidad para máxima durabilidad",
    },
    {
      icon: "⚡",
      title: "ENVÍO RÁPIDO",
      text: "Entrega express en 24-48 horas",
    },
  ]

  return (
    <section className="bg-[#e9e9e9] px-8 py-24 text-center text-black">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="flex flex-col items-center">
            <div className="mb-8 flex h-[82px] w-[82px] items-center justify-center bg-[#111a2c] text-[36px] text-white">
              {item.icon}
            </div>

            <h3 className="text-[28px] font-extrabold uppercase">
              {item.title}
            </h3>

            <p className="mt-4 max-w-[320px] text-[18px] leading-8 text-[#333333]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}