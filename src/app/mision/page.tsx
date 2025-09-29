import Image from "next/image";

export default function Mision() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center">
      {/* Imagen de fondo */}
      <Image
        src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop"
        alt="Innovación tecnológica"
        fill
        className="object-cover"
        priority
      />
      {/* Capa oscura para contraste */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Contenido centrado */}
      <div className="relative z-10 text-center max-w-3xl px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          MISIÓN
        </h1>
        <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
          Hacemos de la empresa una compañía latinoamericana que potencia el
          capital intelectual para transformar la calidad de vida de las
          personas a través de la innovación tecnológica.
        </p>
      </div>
    </section>
  );
}
