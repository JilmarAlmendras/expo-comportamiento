import Image from "next/image";

export default function Seleccionar() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
      <div className="max-w-4xl mx-auto text-center space-y-8 px-6">
        {/* Título */}
        <h1 className="text-3xl md:text-5xl font-extrabold">
          SELECCIONAR Y JUSTIFICAR EL USO DE HERRAMIENTAS TECNOLÓGICAS
        </h1>

        {/* Descripción */}
        <p className="text-lg md:text-xl leading-relaxed text-blue-100">
          (Software de gestión de personas) para facilitar la implementación y
          el seguimiento de las mejoras propuestas.
        </p>

        {/* Imagen */}
        <div className="relative w-full h-64 md:h-80 mx-auto rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80&w=1600&auto=format&fit=crop"
            alt="Herramientas tecnológicas - gestión de personas"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      </div>
    </section>
  );
}
