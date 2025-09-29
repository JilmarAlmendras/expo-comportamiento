import Image from "next/image";

export default function Evaluar() {
  return (
    <section className="w-full max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Texto */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            EVALUAR LA CALIDAD DEL LIDERAZGO
          </h2>

          <p className="text-lg text-slate-700 leading-relaxed">
            Implementar un sistema de retroalimentación <b>360 grados</b> que
            evalúe las habilidades de liderazgo de los gerentes (comunicación,
            delegación y motivación). El objetivo es obtener una visión completa
            desde pares, subordinados y superiores para diseñar planes de mejora
            concretos.
          </p>
        </div>

        {/* Imagen principal */}
        <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop"
            alt="Evaluación de liderazgo - retroalimentación 360°"
            fill
            className="object-cover"
            priority
          />

          {/* Overlay con nota */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
          <div className="absolute left-6 bottom-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border">
            <h4 className="text-sm font-semibold text-slate-900">
              Retroalimentación 360°
            </h4>
            <p className="text-xs text-slate-700">
              Anónima · Estructurada · Orientada a resultados
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
