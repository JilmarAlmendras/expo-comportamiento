import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function Outsourcing() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-16 flex flex-col items-center px-6">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-slate-800 mb-12">
        OUTSOURCING
      </h1>

      {/* Sección 1: definición */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden mb-10">
        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
          <div className="relative w-full md:w-1/2 h-72">
            <Image
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop"
              alt="External services"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          <div className="md:w-1/2 space-y-6">
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed text-justify">
              El <b>Outsourcing</b> significa delegar tareas o servicios a
              empresas o profesionales externos para que la organización se
              concentre en su <i>core business</i>. En Jalasoft, esta práctica
              es fundamental para optimizar recursos y aumentar la eficiencia.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Sección 2: aplicación en Jalasoft */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden mb-10">
        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row-reverse gap-8 items-center">
          <div className="relative w-full md:w-1/2 h-72">
            <Image
              src="https://images.unsplash.com/photo-1603354350317-6f7aaa5911c5?q=80&w=1600&auto=format&fit=crop"
              alt="Team working outsourcing"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          <div className="md:w-1/2 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              Aplicación en Jalasoft
            </h2>
            <ul className="list-disc list-inside text-lg md:text-xl text-slate-700 space-y-2">
              <li>Servicios de limpieza y mantenimiento.</li>
              <li>Seguridad privada.</li>
              <li>Comedor y catering.</li>
              <li>Auditoría externa y soporte contable.</li>
            </ul>
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed">
              Además, Jalasoft también actúa como proveedor de outsourcing para
              empresas de Estados Unidos y Europa, desarrollando proyectos de
              software a medida con talento local altamente calificado.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Sección 3: impacto */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden">
        <CardContent className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6 text-center">
            Impacto en la Empresa
          </h2>
          <ul className="space-y-4 text-lg md:text-xl text-slate-700">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Aumenta la eficiencia operativa.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Reduce costos fijos.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Mejora la calidad del trabajo especializado.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Permite concentrarse en innovación y mejora continua.
            </li>
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
