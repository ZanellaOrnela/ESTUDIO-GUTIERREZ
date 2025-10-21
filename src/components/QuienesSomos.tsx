import Image from 'next/image'

export default function QuienesSomos() {
  return (
    <section id="quienes-somos" className="py-16 md:py-24 bg-gray-100 text-black">
      <div className="container">
        {/* Header centrado */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-accent tracking-tight mb-4">QUIÉNES SOMOS</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Un Estudio Jurídico que Prioriza a las Personas.</p>
        </div>

        {/* Contenido principal */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Columna izquierda - Información principal */}
          <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl border border-brand-accent/20">
              <h3 className="text-lg lg:text-xl font-bold text-brand-accent mb-4">Presentación</h3>
              <p className="text-gray-700 leading-relaxed text-sm lg:text-base">
                En Gutiérrez Martínez & Asociados, bajo la dirección de la abogada Luciana Gutiérrez, entendemos que detrás de cada caso hay una historia personal y una necesidad de ser escuchado. Somos un equipo de profesionales dedicados a ofrecer soluciones legales efectivas con un enfoque humano, cercano y totalmente transparente.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl border border-brand-accent/20">
              <h3 className="text-lg lg:text-xl font-bold text-brand-accent mb-4">Misión</h3>
              <p className="text-gray-700 leading-relaxed text-sm lg:text-base">
                Nuestra misión es defender con integridad y excelencia los derechos de cada cliente, brindando una asesoría legal estratégica y sensible que garantice la protección de sus intereses y le devuelva la paz mental.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl border border-brand-accent/20">
              <h3 className="text-lg lg:text-xl font-bold text-brand-accent mb-4">Valores Centrales</h3>
              <p className="text-gray-700 leading-relaxed text-sm lg:text-base">
                Actuamos con Compromiso inquebrantable, Sensibilidad ante su situación, Justicia como meta final e Integridad en cada paso del proceso. Estos pilares guían nuestra relación con usted y su caso.
              </p>
            </div>
          </div>

          {/* Columna derecha - Imagen de la doctora */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="relative">
              <div className="w-64 h-80 sm:w-72 sm:h-88 lg:w-80 lg:h-96 bg-white rounded-2xl shadow-xl border border-brand-accent/20 overflow-hidden">
                <Image
                  src="/1677937796228.jpeg"
                  alt="Dra. Luciana Gutiérrez - Abogada"
                  width={320}
                  height={384}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 lg:-bottom-4 lg:-right-4 bg-brand-accent text-black px-4 py-2 lg:px-6 lg:py-3 rounded-xl shadow-lg">
                <p className="font-bold text-xs lg:text-sm">Dra. Luciana Gutiérrez</p>
                <p className="text-xs">Abogada</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


