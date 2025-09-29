import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Building2 } from "lucide-react";

export default function Joint() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-16 flex flex-col items-center px-6">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-slate-800 mb-12">
        JOINT VENTURE
      </h1>

      {/* Definición */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden mb-10">
        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
          <div className="relative w-full md:w-1/2 h-72">
            <Image
              src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1600&auto=format&fit=crop"
              alt="Business partnership"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <p className="text-lg md:text-xl text-slate-700 leading-relaxed text-justify">
              Un <b>joint venture</b> es una alianza estratégica entre dos o más
              empresas para desarrollar un proyecto en conjunto. No es una
              fusión, sino una colaboración temporal donde se comparten{" "}
              <b>riesgos, beneficios y responsabilidades</b>.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Aplicación en Jalasoft */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden mb-10">
        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row-reverse gap-8 items-center">
          <div className="relative w-full md:w-1/2 h-72">
            <Image
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop"
              alt="Teamwork collaboration"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>
          <div className="md:w-1/2 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              Aplicación en Jalasoft
            </h2>
            <ul className="list-disc list-inside text-lg md:text-xl text-slate-700 space-y-2">
              <li>
                Colaboraciones con empresas internacionales para desarrollar
                nuevas soluciones.
              </li>
              <li>
                Alianzas locales para licitaciones del Estado o proyectos
                regionales.
              </li>
              <li>
                Joint ventures con universidades en investigación y desarrollo
                tecnológico (IA, blockchain, IoT).
              </li>
              <li>
                Beneficios: aprendizaje cultural, adopción de mejores prácticas,
                acceso a nuevos mercados y reducción de riesgos.
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Impacto */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden mb-10">
        <CardContent className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6 text-center">
            Impacto en la Empresa
          </h2>
          <ul className="space-y-4 text-lg md:text-xl text-slate-700">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Fomenta la innovación abierta.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Aumenta la presencia internacional.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Potencia el intercambio de conocimiento y experiencias.
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-600 mt-1" />
              Reduce riesgos financieros al compartir inversión y esfuerzo.
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Empresas recomendadas */}
      <Card className="max-w-6xl shadow-2xl rounded-2xl overflow-hidden">
        <CardContent className="p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6 text-center">
            Empresas Recomendadas para Colaborar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: "Microsoft (EE. UU.)",
                why: "Jalasoft ya trabaja con tecnologías .NET.",
                goal: "Soluciones empresariales con Azure e IA.",
              },
              {
                name: "Globant (Argentina)",
                why: "Líder en transformación digital en LatAm.",
                goal: "Expansión en mercados emergentes y soluciones compartidas.",
              },
              {
                name: "EPAM Systems (Europa/EE. UU.)",
                why: "Experiencia global en outsourcing.",
                goal: "Ampliar servicios internacionales con delivery remoto.",
              },
              {
                name: "Google (Google Cloud Partners)",
                why: "Potencia en cloud e inteligencia artificial.",
                goal: "Desarrollar soluciones SaaS y de machine learning.",
              },
              {
                name: "KIO Networks (México)",
                why: "Especialista en infraestructura en LatAm.",
                goal: "Proveer data centers y servicios conjuntos en la región.",
              },
              {
                name: "Universidad Mayor de San Simón / UCB (Bolivia)",
                why: "Alineadas con la visión educativa de Jalasoft.",
                goal: "Laboratorios de innovación e investigación aplicada.",
              },
            ].map((company, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-md border border-slate-200"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Building2 className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-slate-800">
                    {company.name}
                  </h3>
                </div>
                <p className="text-slate-700 text-lg">
                  <b>¿Por qué?</b> {company.why}
                </p>
                <p className="text-slate-700 text-lg">
                  <b>Objetivo del JV:</b> {company.goal}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
