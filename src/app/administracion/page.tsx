import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRightCircle, Snowflake, RefreshCw, Lock } from "lucide-react";

export default function Administracion() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-16 flex flex-col items-center px-6">
      {/* Título */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-slate-800 mb-12">
        ADMINISTRACIÓN DEL CAMBIO PLANEADO <br /> (Modelo de Kurt Lewin)
      </h1>

      {/* Imagen introductoria */}
      <div className="relative w-full max-w-4xl h-80 mb-12">
        <Image
          src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1600&auto=format&fit=crop"
          alt="Change management concept"
          fill
          className="object-cover rounded-2xl shadow-xl"
        />
      </div>

      {/* Fases */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
        {/* Descongelar */}
        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Snowflake className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-bold text-slate-800">
                1) Descongelar
              </h2>
            </div>
            <ul className="list-disc list-inside text-lg text-slate-700 space-y-2">
              <li>
                Comunicar razones del cambio (baja motivación, micromanagement).
              </li>
              <li>Involucrar líderes en diagnóstico y soluciones.</li>
              <li>Sensibilizar al personal con talleres y charlas.</li>
            </ul>
          </CardContent>
        </Card>

        {/* Cambiar */}
        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-8 h-8 text-orange-500" />
              <h2 className="text-2xl font-bold text-slate-800">2) Cambiar</h2>
            </div>
            <ul className="list-disc list-inside text-lg text-slate-700 space-y-2">
              <li>Aplicar nueva estructura organizacional (equipos ágiles).</li>
              <li>Capacitar gerentes en liderazgo y gestión de personas.</li>
              <li>Implementar evaluaciones 360° y diagnóstico DISC.</li>
            </ul>
          </CardContent>
        </Card>

        {/* Reforzar */}
        <Card className="shadow-lg rounded-2xl">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center gap-3">
              <Lock className="w-8 h-8 text-green-600" />
              <h2 className="text-2xl font-bold text-slate-800">3) Reforzar</h2>
            </div>
            <ul className="list-disc list-inside text-lg text-slate-700 space-y-2">
              <li>
                Consolidar nuevas prácticas con reconocimientos y evaluaciones.
              </li>
              <li>Incorporar políticas en manuales y procesos.</li>
              <li>Celebrar logros tempranos para reforzar motivación.</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Flecha decorativa */}
      <div className="flex justify-center mt-12">
        <ArrowRightCircle className="w-12 h-12 text-slate-500" />
      </div>
    </section>
  );
}
