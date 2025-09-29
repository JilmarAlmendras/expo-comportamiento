import Image from "next/image";

export default function Vision() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        {/* Texto */}
        <div className="text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold">VISIÓN</h1>
          <p className="text-lg md:text-xl leading-relaxed text-indigo-100">
            La visión de Jalasoft es hacer industria en tecnología de
            Latinoamérica para el mundo.
          </p>
        </div>

        {/* Imagen ilustrativa */}
        <div className="relative w-full h-72 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=1600&auto=format&fit=crop"
            alt="Visión tecnológica futurista"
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
