import Image from "next/image";

export default function General() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-blue-100 py-16">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        {/* Texto */}
        <div className="bg-white/90 shadow-xl rounded-2xl p-8 md:p-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-6">
            OBJETIVO GENERAL
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            Desarrollar un plan estratégico del comportamiento organizacional
            para optimizar el desempeño laboral de la empresa{" "}
            <span className="font-bold">Jala</span> mediante el diagnóstico del
            comportamiento organizacional.
          </p>
        </div>

        {/* Imagen */}
        <div className="relative w-full h-80 md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop"
            alt="Estrategia y planificación empresarial"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
