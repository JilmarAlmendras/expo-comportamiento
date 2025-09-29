import Image from "next/image";

export default function Arbol() {
  return (
    <div className="flex flex-col gap-5 justify-between items-center">
      <h1 className="text-3xl font-bold">ARBOL DE PROBLEMAS</h1>
      <Image src="/arbol.png" alt="Foto de perfil" width={900} height={700} />
    </div>
  );
}
