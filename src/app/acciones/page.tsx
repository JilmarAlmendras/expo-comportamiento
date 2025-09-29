import { Card, CardContent } from "@/components/ui/card";
import { Award, Gift, Users } from "lucide-react";

export default function Acciones() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-indigo-50 to-white py-16 px-6 flex flex-col items-center">
      {/* Título */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-800 mb-12 text-center">
        Acciones de Motivación Laboral
      </h1>

      {/* Descripción breve */}
      <p className="text-lg md:text-xl text-slate-700 max-w-4xl text-center mb-10">
        El bajo desempeño en Jalasoft está vinculado a la desmotivación por
        falta de reconocimiento, sobrecarga laboral y escasa autonomía. Para
        solucionarlo, se plantean acciones motivacionales que impacten en las
        necesidades psicológicas, profesionales y sociales de los colaboradores.
      </p>

      {/* Secciones */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
        {/* Intrínseca */}
        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-yellow-600" />
              <h2 className="text-2xl font-bold text-slate-800">
                1) Motivación Intrínseca
              </h2>
            </div>
            <ul className="list-disc list-inside text-lg text-slate-700 space-y-2">
              <li>Programa de reconocimiento mensual (“Talento del Mes”).</li>
              <li>
                Planes de carrera individualizados (crecimiento técnico y
                gerencial).
              </li>
              <li>Centro de Aprendizaje Interno con capacitaciones.</li>
            </ul>
          </CardContent>
        </Card>

        {/* Extrínseca */}
        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Gift className="w-8 h-8 text-pink-600" />
              <h2 className="text-2xl font-bold text-slate-800">
                2) Motivación Extrínseca
              </h2>
            </div>
            <ul className="list-disc list-inside text-lg text-slate-700 space-y-2">
              <li>Bonificaciones por cumplimiento de objetivos.</li>
              <li>
                Flexibilidad laboral (teletrabajo parcial, horarios
                escalonados).
              </li>
              <li>Días libres por desempeño o aniversario laboral.</li>
            </ul>
          </CardContent>
        </Card>

        {/* Social */}
        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-green-600" />
              <h2 className="text-2xl font-bold text-slate-800">
                3) Motivación Social
              </h2>
            </div>
            <ul className="list-disc list-inside text-lg text-slate-700 space-y-2">
              <li>
                Actividades de integración trimestrales (team building,
                hackathons, voluntariado).
              </li>
              <li>
                Encuestas de satisfacción y buzón de sugerencias anónimas.
              </li>
              <li>
                Programas de bienestar emocional: apoyo psicológico, pausas
                activas, mindfulness.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
