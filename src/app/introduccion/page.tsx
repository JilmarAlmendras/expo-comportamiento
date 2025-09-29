import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function Introduccion() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col items-center p-10">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-10 text-slate-800">
        INTRODUCCIÓN
      </h1>

      {/* Primera sección */}
      <Card className="max-w-5xl shadow-2xl rounded-2xl overflow-hidden">
        <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-center">
          {/* Imagen izquierda */}
          <div className="w-full md:w-1/2 h-72 relative">
            <Image
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop"
              alt="Tecnología Jalasoft"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Texto derecha */}
          <div className="md:w-1/2 space-y-4">
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              El comportamiento organizacional es un elemento clave para el
              éxito de las empresas modernas, ya que permite comprender cómo
              influyen las actitudes, valores y motivaciones de los
              colaboradores en el cumplimiento de los objetivos estratégicos.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              En un entorno empresarial altamente competitivo y globalizado,
              como el de la industria del software, resulta indispensable contar
              con un plan que permita evaluar, diagnosticar y mejorar los
              factores humanos que determinan la productividad, la innovación y
              la satisfacción laboral.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Segunda sección */}
      <Card className="max-w-5xl shadow-2xl rounded-2xl overflow-hidden mt-10">
        <CardContent className="p-8 flex flex-col md:flex-row-reverse gap-8 items-center">
          {/* Imagen derecha */}
          <div className="w-full md:w-1/2 h-72 relative">
            <Image
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop"
              alt="Trabajo en equipo"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Texto izquierda */}
          <div className="md:w-1/2 space-y-4">
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              El presente proyecto tiene como propósito desarrollar un Plan
              Estratégico de Evaluación del Comportamiento Organizacional en{" "}
              <b>Jalasoft</b>, empresa referente en la industria tecnológica
              boliviana y latinoamericana.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              Mediante herramientas de diagnóstico, análisis situacional y
              propuestas de mejora, se busca fortalecer la cultura
              organizacional, optimizar el liderazgo y elevar la motivación de
              los equipos de trabajo.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
