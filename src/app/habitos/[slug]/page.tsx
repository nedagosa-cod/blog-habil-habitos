import type { ReactNode } from "react";
import OlerBienSiempre from "../components/OlerBienSiempre";
import Hiperhidrosis from "../components/Hiperhidrosis";
import CuidadoPielHombre from "../components/CuidadoPielHombre";

// Componentes de cada hábito
const habitosComponents: Record<string, () => ReactNode> = {
  "oler-bien-siempre": OlerBienSiempre,
  hiperhidrosis: Hiperhidrosis,
  "cuidado-piel-hombre": CuidadoPielHombre,
  // Aquí puedes agregar más componentes en el futuro
  // "otro-habito": OtroHabitoComponent,
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!slug) {
    return <div>Slug not found</div>;
  }

  const HabitoComponent = habitosComponents[slug];

  if (!HabitoComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Hábito no encontrado
          </h1>
          <p className="text-gray-600 mb-6">
            El hábito &quot;{slug}&quot; no existe aún.
          </p>
          <a href="/habitos" className="text-blue-600 hover:underline">
            Ver todos los hábitos
          </a>
        </div>
      </div>
    );
  }

  return <HabitoComponent />;
}
