import Image from "next/image";

export default function Descripcion() {
  return (
    <div className="flex flex-col gap-5 justify-between items-center">
      <h1 className="text-3xl font-bold">DESCRIPCION DE PUESTOS</h1>
      <Image src="/uno.png" alt="Foto de perfil" width={900} height={700} />
      <Image src="/dos.png" alt="Foto de perfil" width={900} height={700} />
      <Image src="/tres.png" alt="Foto de perfil" width={900} height={700} />
    </div>
  );
}
