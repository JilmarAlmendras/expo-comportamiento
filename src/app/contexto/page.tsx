import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function Contexto() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col items-center p-10">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-10 text-slate-800">
        CONTEXTO DE LA EMPRESA
      </h1>

      {/* Primera sección */}
      <Card className="max-w-5xl shadow-2xl rounded-2xl overflow-hidden">
        <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-center">
          {/* Imagen izquierda */}
          <div className="w-full md:w-1/2 h-72 relative">
            <Image
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop"
              alt="Software Development"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Texto derecha */}
          <div className="md:w-1/2 space-y-4">
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              <b>Jalasoft</b> es una empresa boliviana de desarrollo de software
              fundada con el propósito de generar industria tecnológica en
              Latinoamérica para el mundo. Desde su creación, se ha
              caracterizado por potenciar el capital intelectual de jóvenes
              profesionales, brindándoles formación de calidad y oportunidades
              de desarrollo en proyectos de alcance internacional.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              Jalasoft ha desarrollado un modelo de trabajo orientado a la
              exportación de servicios de software, destacando por la calidad y
              automatización de sus procesos.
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
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop"
              alt="Teamwork in Technology"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Texto izquierda */}
          <div className="md:w-1/2 space-y-4">
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              Asimismo, la empresa mantiene un fuerte compromiso con la
              educación y el desarrollo social, implementando programas de
              capacitación que permiten a sus colaboradores convertirse en{" "}
              <b>“Jalasoft Core Engineers”</b> y enfrentar con éxito los retos
              del mercado global.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              Gracias a este enfoque, Jalasoft se ha posicionado como un socio
              estratégico para empresas internacionales, participando en
              proyectos de alta complejidad tecnológica y contribuyendo al
              crecimiento de la industria digital en Bolivia y la región.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Tercera sección */}
      <Card className="max-w-5xl shadow-2xl rounded-2xl overflow-hidden mt-10">
        <CardContent className="p-8 flex flex-col md:flex-row gap-8 items-center">
          {/* Imagen izquierda */}
          <div className="w-full md:w-1/2 h-72 relative">
            <Image
              src="https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=1600&auto=format&fit=crop"
              alt="Global Business Challenges"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Texto derecha */}
          <div className="md:w-1/2 space-y-4">
            <p className="text-lg md:text-xl leading-relaxed text-slate-700 text-justify">
              Sin embargo, al igual que toda organización, enfrenta desafíos
              internos relacionados con la motivación, el liderazgo y la gestión
              del talento, los cuales hacen necesario el diseño de un{" "}
              <b>plan estratégico</b> que permita optimizar su desempeño
              organizacional.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
