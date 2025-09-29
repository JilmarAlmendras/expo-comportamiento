import Image from "next/image";

export default function Justificacion() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        {/* Imagen ilustrativa */}
        <div className="relative w-full h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop"
            alt="Liderazgo y trabajo en equipo"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Texto de justificación */}
        <div className="bg-white shadow-xl rounded-2xl p-8 md:p-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6 text-center md:text-left">
            JUSTIFICACIÓN DE CAUSAS Y EFECTOS
          </h1>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
            La falta de capacitación en liderazgo es una causa directa del{" "}
            <span className="font-semibold">micromanagement</span>, ya que un
            líder sin las habilidades para delegar y confiar en su equipo optará
            por el control excesivo. Esta falta de habilidades también
            contribuye a una selección inadecuada, porque la empresa podría no
            tener criterios claros para identificar a los candidatos correctos
            para roles de gestión. Esto, a su vez, genera un ambiente de trabajo
            hostil, donde los empleados sienten que su crecimiento no es
            valorado. Como resultado, la baja moral es inevitable, lo que se
            traduce en baja productividad y, finalmente, en alta rotación de
            personal. Los empleados talentosos no permanecerán en una
            organización donde no se sienten apoyados y donde su crecimiento
            está estancado. Esto tiene un efecto dominó, afectando los
            resultados financieros y la reputación de la empresa.
          </p>
        </div>
      </div>
    </section>
  );
}
