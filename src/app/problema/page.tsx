import Image from "next/image";

export default function Problema() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-r from-red-50 to-red-100 py-16">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10 px-6">
        {/* Imagen representativa */}
        <div className="relative w-full md:w-1/2 h-72 md:h-96 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&q=80&w=1200&fit=crop"
            alt="Problema de bajo desempeño laboral"
            fill
            className="object-cover"
          />
        </div>

        {/* Texto */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-red-700 mb-6">
            DESCRIPCIÓN DEL PROBLEMA
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            Bajo desempeño laboral en la empresa{" "}
            <span className="font-bold">Jalasoft</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
