import Image from "next/image";

export default function Desarrollar() {
  return (
    <section className="relative w-full h-[90vh] flex items-center justify-center text-center">
      {/* Imagen de fondo */}
      <Image
        src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop"
        alt="Objetivo General - Tecnología"
        fill
        priority
        className="object-cover"
      />

      {/* Capa oscura para resaltar el texto */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Contenido */}
      <div className="relative z-10 max-w-4xl px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-6">
          OBJETIVO GENERAL
        </h1>
        <p className="text-lg md:text-2xl leading-relaxed text-gray-200 drop-shadow-md">
          Desarrollar un{" "}
          <b>
            Plan Estratégico de Evaluación del Comportamiento Organizacional
          </b>
          que permita diagnosticar las áreas críticas de la cultura, el
          liderazgo y la motivación en
          <b> Jalasoft</b>, con el fin de proponer e implementar soluciones que
          mejoren la satisfacción de los empleados, optimicen el rendimiento de
          los equipos y fortalezcan la retención de talento.
        </p>
      </div>
    </section>
  );
}
