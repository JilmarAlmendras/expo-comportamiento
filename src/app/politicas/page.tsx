import {
  GraduationCap,
  Users,
  CheckCircle,
  HeartHandshake,
} from "lucide-react";

export default function Politicas() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200 py-16">
      <div className="max-w-5xl w-full px-6">
        {/* Título */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-gray-800 mb-12">
          POLÍTICAS
        </h1>

        {/* Lista con íconos */}
        <ul className="space-y-8 text-lg md:text-xl text-gray-700">
          <li className="flex items-start gap-4">
            <GraduationCap className="w-10 h-10 text-indigo-600 flex-shrink-0" />
            <p>
              <span className="font-bold">Educación y Formación: </span>
              Invertir fuertemente en la educación para desarrollar la industria
              del software y asegurar la producción de software para
              exportación.
            </p>
          </li>

          <li className="flex items-start gap-4">
            <Users className="w-10 h-10 text-blue-600 flex-shrink-0" />
            <p>
              <span className="font-bold">Desarrollo de Talento: </span>
              Capacitar a jóvenes y profesionales para que se conviertan en
              Jalasoft Core Engineers, dotándolos de las herramientas necesarias
              para desenvolverse en la industria global.
            </p>
          </li>

          <li className="flex items-start gap-4">
            <CheckCircle className="w-10 h-10 text-green-600 flex-shrink-0" />
            <p>
              <span className="font-bold">
                Enfoque en Calidad y Automatización:{" "}
              </span>
              Aplicar un alto estándar de calidad y automatización en el
              desarrollo de software.
            </p>
          </li>

          <li className="flex items-start gap-4">
            <HeartHandshake className="w-10 h-10 text-pink-600 flex-shrink-0" />
            <p>
              <span className="font-bold">Impacto Social: </span>
              Transformar las regiones menos favorecidas creando un impacto
              positivo en la vida de las personas y las comunidades a través del
              software.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
