import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, TrendingUp, Users, Lightbulb } from "lucide-react";

export default function Conclusiones() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-16 px-6 flex flex-col items-center">
      {/* Título */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-indigo-900 mb-10">
        Conclusiónes
      </h1>

      {/* Card principal */}
      <Card className="max-w-5xl shadow-2xl rounded-2xl">
        <CardContent className="p-10 space-y-6">
          <p className="text-lg md:text-xl text-slate-700 text-justify leading-relaxed">
            El{" "}
            <b>
              Plan Estratégico de Evaluación del Comportamiento Organizacional
              en Jalasoft-
            </b>
            logró establecer un diagnóstico basado en evidencia, identificando
            el <b>Bajo Desempeño Laboral</b> como el problema central. Este se
            encuentra causado principalmente por la{" "}
            <b>Baja Motivación y Compromiso del Personal</b>, la{" "}
            <b>deficiencia en la Comunicación Interna</b> y la{" "}
            <b>falta de Seguimiento y Evaluación del Desempeño</b>, agravados
            por la centralización de decisiones y la sobrecarga laboral.
          </p>

          <p className="text-lg md:text-xl text-slate-700 text-justify leading-relaxed">
            El diagnóstico se apoyó en herramientas como el{" "}
            <b>Árbol de Problemas</b>, el <b>Análisis FODA</b>, la{" "}
            <b>Evaluación 360°</b> y el <b>Test DISC</b>, logrando una visión
            integral a nivel individual, grupal y organizacional.
          </p>

          {/* Puntos clave con íconos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-8 h-8 text-yellow-600" />
              <p className="text-lg text-slate-700">
                Promueve el <b>Empoderamiento</b> para aumentar la autonomía de
                los equipos técnicos.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-8 h-8 text-green-600" />
              <p className="text-lg text-slate-700">
                Integra el uso estratégico de <b>Outsourcing</b> y{" "}
                <b>Joint Ventures</b>.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <p className="text-lg text-slate-700">
                Favorece la <b>innovación abierta</b> y la eficiencia operativa.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-8 h-8 text-indigo-700" />
              <p className="text-lg text-slate-700">
                Incrementará el desempeño laboral y consolidará la{" "}
                <b>cultura de aprendizaje y meritocracia</b>.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
