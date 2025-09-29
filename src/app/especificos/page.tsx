import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function Especificos() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        {/* Texto con lista */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
          <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
            OBJETIVOS ESPECÍFICOS
          </h1>

          <ul className="space-y-5 text-lg md:text-xl text-gray-700">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Realizar un árbol de problemas para identificar las debilidades de
              la empresa.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Analizar la situación interna de la empresa con los datos
              recopilados.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Proponer una solución para optimizar y mejorar el desempeño
              laboral.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Aplicar las herramientas de gestión empresarial en la empresa
              JALASOFT.
            </li>
          </ul>
        </div>

        {/* Imagen */}
        <div className="relative w-full h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop"
            alt="Trabajo en equipo y objetivos estratégicos"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
