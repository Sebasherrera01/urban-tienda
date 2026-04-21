export default function Products() {
  const products = [
    { name: "Camiseta Básica Urban", desc: "Algodón 100% orgánico", price: "€29" },
    { name: "Jeans Slim Fit", desc: "Denim premium stretch", price: "€89" },
    { name: "Sudadera Oversize", desc: "Algodón French Terry", price: "€65" },
    { name: "Chaqueta Bomber", desc: "Nylon resistente al agua", price: "€120" },
    { name: "Gorra Snapback", desc: "Bordado premium", price: "€35" },
    { name: "Zapatillas Urban", desc: "Suela de goma antideslizante", price: "€95" },
  ]

  return (
    <section id="productos" className="scroll-mt-24 bg-[#111111] px-8 py-24 text-white">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <h2 className="text-[42px] font-extrabold uppercase">NUESTRA COLECCIÓN</h2>
          <p className="mt-4 text-[20px] text-[#d0d0d0]">
            Estilo urbano para cada ocasión
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <div key={product.name} className="overflow-hidden border border-white/10 bg-[#1d1d1d]">
              <div className="flex h-[260px] items-center justify-center bg-[#2a2a2a] text-[#bdbdbd]">
                Imagen del producto
              </div>

              <div className="p-8">
                <h3 className="text-[26px] font-bold">{product.name}</h3>
                <p className="mt-3 text-[18px] text-[#c9c9c9]">{product.desc}</p>

                <div className="mt-8 flex items-center justify-between">
                  <span className="text-[28px] font-extrabold">{product.price}</span>
                  <button className="border border-white px-6 py-3 text-[15px] font-bold uppercase">
                    AÑADIR
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}