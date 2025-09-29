import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Network } from "lucide-react";

export default function Reestructuracion() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-slate-100 py-16 flex flex-col items-center px-6">
      {/* Título principal */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-slate-800 mb-12">
        REESTRUCTURACIÓN O REINGENIERÍA ORGANIZACIONAL
      </h1>

      {/* Intro con imagen */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden mb-12">
        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
          {/* Imagen izquierda */}
          <div className="relative w-full md:w-1/2 h-72">
            <Image
              src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1600&auto=format&fit=crop"
              alt="Organizational restructuring"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Texto derecha */}
          <div className="md:w-1/2 space-y-6">
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed text-justify">
              La <b>reingeniería organizacional</b> busca rediseñar procesos,
              roles y estructuras para hacer más eficiente la operación interna.
              En el caso de <b>Jalasoft</b>, se plantea una revisión integral
              del modelo organizativo, enfocada en la{" "}
              <b>agilidad, autonomía y comunicación efectiva</b>.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Propuestas específicas */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden">
        <CardContent className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 text-center">
            Propuestas Específicas
          </h2>

          <ul className="space-y-6 text-lg md:text-xl text-slate-700">
            {[
              "Clarificar líneas de autoridad y comunicación: eliminar duplicidad de funciones entre áreas técnicas y operativas.",
              "Fomentar estructuras más horizontales: los equipos de desarrollo y QA deben tener mayor autonomía.",
              "Implementar células ágiles (Squads): pequeños equipos multidisciplinarios que trabajen con Scrum o Kanban.",
              "Desarrollar liderazgo distribuido: ingenieros senior y arquitectos como mentores de juniors.",
              "Crear un Comité de Innovación y Mejora Continua que evalúe propuestas de los empleados.",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-600 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
