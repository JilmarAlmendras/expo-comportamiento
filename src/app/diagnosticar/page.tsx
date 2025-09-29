import Image from "next/image";

export default function Diagnosticar() {
  return (
    <section className="w-full max-w-6xl mx-auto p-6">
      <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-3">
        {/* Columna visual (solo en desktop) */}
        <div className="hidden md:flex md:flex-col md:gap-4 md:col-span-1 p-4">
          <div className="relative h-40 rounded-xl overflow-hidden shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop"
              alt="Tecnología - servidores y código"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* <div className="relative h-40 rounded-xl overflow-hidden shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop"
              alt="Equipo trabajando en software"
              fill
              className="object-cover"
            />
          </div> */}
        </div>

        {/* Contenido */}
        <div className="col-span-3 md:col-span-2 p-8 md:pl-10">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
            DIAGNOSTICAR EL CLIMA LABORAL
          </h2>

          <p className="text-lg text-slate-700 leading-relaxed mb-6 text-justify">
            Diseñar y aplicar encuestas de clima laboral y de satisfacción para
            identificar las percepciones de los empleados sobre la compensación,
            el ambiente de trabajo y las oportunidades de crecimiento.
          </p>

          <div className="flex items-start gap-6">
            {/* Imagen decorativa */}
            {/* <div className="relative w-28 h-28 rounded-xl overflow-hidden shadow-lg flex-shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1581093588401-22d58b6b00aa?q=80&w=1200&auto=format&fit=crop"
                alt="Analítica y métricas"
                fill
                className="object-cover"
              />
            </div> */}

            {/* Texto adicional / puntos */}
            <div className="flex-1">
              <ul className="list-disc pl-5 text-slate-700 space-y-2">
                <li>Encuestas anónimas cuantitativas y cualitativas.</li>
                <li>Análisis de resultados por equipos y áreas.</li>
                <li>
                  Reporte con indicadores (satisfacción, compromiso, retención).
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Accent decor (opcional) */}
        <div className="absolute -right-10 -top-10 hidden lg:block">
          <div className="w-40 h-40 bg-gradient-to-tr from-blue-400/30 to-indigo-400/20 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
}
