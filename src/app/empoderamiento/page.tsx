import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Empoderamiento() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-16 flex flex-col items-center px-6">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-slate-800 mb-12">
        EMPODERAMIENTO
      </h1>

      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden">
        <CardContent className="p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center">
          {/* Imagen */}
          <div className="relative w-full h-72 md:h-[450px]">
            <Image
              src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?q=80&w=1600&auto=format&fit=crop"
              alt="Trabajo en equipo y empoderamiento"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Texto */}
          <div className="space-y-6">
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed text-justify">
              El empoderamiento es una práctica organizacional en la que se
              otorga mayor autonomía, confianza y responsabilidad a los
              trabajadores para tomar decisiones, participar en la planeación y
              contribuir activamente al éxito de los proyectos.
            </p>

            <p className="text-lg md:text-xl text-slate-700 leading-relaxed text-justify">
              <b>Aplicación detallada en Jalasoft:</b> Los equipos trabajan bajo
              metodologías ágiles como <b>Scrum</b> o <b>Kanban</b>, lo que
              permite que cada miembro tenga un rol activo en la toma de
              decisiones diarias. Se promueve que programadores, diseñadores,
              testers y DevOps tengan voz en decisiones técnicas y que la
              estructura organizacional fomente un liderazgo distribuido.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Segunda tarjeta: impacto */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden mt-10">
        <CardContent className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6 text-center">
            Impacto en la Empresa
          </h2>
          <ul className="space-y-4 text-lg md:text-xl text-slate-700">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Mejora la motivación y compromiso de los empleados.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Incrementa la calidad del trabajo y fomenta la innovación.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Reduce la necesidad de supervisión constante.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Acelera la ejecución de proyectos.
            </li>
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
