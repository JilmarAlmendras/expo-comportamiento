import Image from "next/image";

export default function Objetivos() {
  return (
    <div className="flex flex-col gap-5 justify-between items-center">
      <h1 className="text-3xl font-bold">ARBOL DE OBJETIVOS</h1>
      <Image
        src="/objetivos.png"
        alt="Foto de perfil"
        width={900}
        height={700}
      />
    </div>
  );
}
