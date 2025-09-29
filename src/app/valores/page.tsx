import { Users, Clock, BookOpen, Award } from "lucide-react";

export default function Valores() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-200">
      <div className="max-w-5xl mx-auto text-center px-6">
        {/* Título */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-10">
          VALORES / CULTURA ORGANIZACIONAL
        </h1>

        {/* Descripción */}
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-14">
          Se basan en la <span className="font-semibold">colaboración</span>, el{" "}
          <span className="font-semibold">respeto</span>, la{" "}
          <span className="font-semibold">puntualidad</span>. La cultura de JALA
          se enfoca en el{" "}
          <span className="font-semibold">aprendizaje continuo</span> y la{" "}
          <span className="font-semibold">meritocracia</span>.
        </p>

        {/* Íconos representando los valores */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center">
            <Users className="w-14 h-14 text-indigo-600 mb-3" />
            <span className="text-gray-800 font-medium">Colaboración</span>
          </div>
          <div className="flex flex-col items-center">
            <Clock className="w-14 h-14 text-blue-600 mb-3" />
            <span className="text-gray-800 font-medium">Puntualidad</span>
          </div>
          <div className="flex flex-col items-center">
            <BookOpen className="w-14 h-14 text-green-600 mb-3" />
            <span className="text-gray-800 font-medium">Aprendizaje</span>
          </div>
          <div className="flex flex-col items-center">
            <Award className="w-14 h-14 text-yellow-600 mb-3" />
            <span className="text-gray-800 font-medium">Meritocracia</span>
          </div>
        </div>
      </div>
    </section>
  );
}
