import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex flex-col">
      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16 max-w-7xl mx-auto gap-10">
        {/* Texto principal */}
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-indigo-900 leading-tight">
            Plan Estratégico de Evaluación <br /> del Comportamiento
            Organizacional
          </h1>
          <p className="text-lg md:text-xl text-slate-700">
            Un diagnóstico integral del desempeño laboral en <b>Jalasoft</b>,
            orientado a potenciar la motivación, la innovación y la excelencia
            organizacional.
          </p>
          {/* <div className="flex gap-4">
            <Button className="bg-indigo-700 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-indigo-800">
              Ver Diagnóstico
            </Button>
            <Button variant="outline" className="px-6 py-3 rounded-xl">
              Explorar Estrategias
            </Button>
          </div> */}
        </div>

        {/* Imagen Hero */}
        <div className="flex-1 relative h-96 w-full">
          <Image
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1200&auto=format&fit=crop"
            alt="Equipo de trabajo tecnológico"
            fill
            className="object-cover rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Sección rápida de valores */}
      <section className="bg-white py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center text-indigo-900 mb-10">
          Grupo 5
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-6xl mx-auto">
          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center space-y-3">
              <h3 className="text-lg font-semibold text-indigo-800">
                Integrante 1
              </h3>
              <p className="text-slate-700">Almendras Copa Jilmar</p>
            </CardContent>
          </Card>
          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center space-y-3">
              <h3 className="text-lg font-semibold text-indigo-800">
                Integrante 2
              </h3>
              <p className="text-slate-700">Gregorio Ramirez Dimar Royer</p>
            </CardContent>
          </Card>
          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center space-y-3">
              <h3 className="text-lg font-semibold text-indigo-800">
                Integrante 3
              </h3>
              <p className="text-slate-700">Esteban Mariscal Daniel</p>
            </CardContent>
          </Card>
          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center space-y-3">
              <h3 className="text-lg font-semibold text-indigo-800">
                Integrante 4
              </h3>
              <p className="text-slate-700">
                Suaznabar Olguin Carlos Alejandro
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-md rounded-2xl">
            <CardContent className="p-6 text-center space-y-3">
              <h3 className="text-lg font-semibold text-indigo-800">
                Integrante 5
              </h3>
              <p className="text-slate-700">
                Urquieta Caceres Mauricio Gonzalo
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
