export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-24 bg-[#151515] px-8 py-24 text-white">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <h2 className="text-[42px] font-extrabold uppercase">CONTACTO</h2>
          <p className="mt-4 text-[20px] text-[#d0d0d0]">
            ¿Tienes alguna pregunta? Nos encantaría escucharte
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="border border-white/10 bg-[#1d1d1d] p-10">
            <h3 className="text-[28px] font-extrabold uppercase">
              INFORMACIÓN DE CONTACTO
            </h3>

            <div className="mt-10 space-y-8">
              <div>
                <h4 className="text-[18px] font-bold uppercase">DIRECCIÓN</h4>
                <p className="mt-3 text-[18px] text-[#d2d2d2]">
                  Calle Urban Style 123
                  <br />
                  28001 Madrid, España
                </p>
              </div>

              <div>
                <h4 className="text-[18px] font-bold uppercase">TELÉFONO</h4>
                <p className="mt-3 text-[18px] text-[#d2d2d2]">+34 91 123 45 67</p>
              </div>

              <div>
                <h4 className="text-[18px] font-bold uppercase">EMAIL</h4>
                <p className="mt-3 text-[18px] text-[#d2d2d2]">info@urbanthreads.com</p>
              </div>

              <div>
                <h4 className="text-[18px] font-bold uppercase">HORARIO</h4>
                <p className="mt-3 text-[18px] text-[#d2d2d2]">
                  Lun - Vie: 9:00 - 18:00
                  <br />
                  Sáb: 10:00 - 14:00
                </p>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-[#1d1d1d] p-10">
            <h3 className="text-[28px] font-extrabold uppercase">
              ENVÍANOS UN MENSAJE
            </h3>

            <p className="mt-4 text-[16px] text-[#bdbdbd]">
              Demo: Este es un formulario de demostración. Los mensajes no se enviarán realmente.
            </p>

            <div className="mt-10 space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <input className="w-full border border-white/10 bg-[#111111] px-5 py-4 outline-none" placeholder="NOMBRE" />
                <input className="w-full border border-white/10 bg-[#111111] px-5 py-4 outline-none" placeholder="APELLIDOS" />
              </div>

              <input className="w-full border border-white/10 bg-[#111111] px-5 py-4 outline-none" placeholder="EMAIL" />

              <select className="w-full border border-white/10 bg-[#111111] px-5 py-4 outline-none">
                <option>Selecciona un asunto</option>
                <option>Consulta general</option>
                <option>Información de producto</option>
                <option>Estado de pedido</option>
                <option>Devoluciones</option>
                <option>Otro</option>
              </select>

              <textarea className="min-h-[160px] w-full border border-white/10 bg-[#111111] px-5 py-4 outline-none" placeholder="MENSAJE" />

              <button className="bg-[#f5a000] px-8 py-4 font-bold text-black">
                ENVIAR MENSAJE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}