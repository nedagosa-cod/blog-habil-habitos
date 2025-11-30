import type { Metadata } from "next";
import FAQSchema from "../components/FAQSchema";
import FAQSchemaHiperhidrosis from "../components/FAQSchemaHiperhidrosis";
import FAQSchemaCuidadoPielHombre from "../components/FAQSchemaCuidadoPielHombre";

// Configuración de metadata para cada hábito
const habitosMetadata: Record<string, { title: string; description: string }> =
  {
    "oler-bien-siempre": {
      title: "Cómo oler bien siempre, incluso sin arreglarte mucho",
      description:
        "Guía completa para oler bien siempre: hábitos de piel, ropa, fragancias y alimentación. Descubre por qué algunos hombres huelen bien naturalmente y evita el error del 90% de la gente.",
    },
    hiperhidrosis: {
      title: "Hiperhidrosis: qué hacer si sudas excesivamente",
      description:
        "Guía completa sobre hiperhidrosis: qué es, causas, síntomas y tratamientos disponibles. Aprende sobre antitranspirantes clínicos, iontoforesis, toxina botulínica y más opciones para controlar la sudoración excesiva.",
    },
    "cuidado-piel-hombre": {
      title: "Cuidado de la piel para hombres: guía básica",
      description:
        "Guía completa de cuidado de la piel para hombres: rutina básica de 3 pasos, tipos de piel, productos recomendados y consejos para mantener la piel saludable. Aprende los fundamentos del cuidado de la piel masculina.",
    },
    // Aquí puedes agregar más hábitos en el futuro
    // "otro-habito": {
    //   title: "Título del otro hábito",
    //   description: "Descripción del otro hábito",
    // },
  };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const metadata = habitosMetadata[slug];

  if (!metadata) {
    return {
      title: "Hábito no encontrado",
      description: "El hábito que buscas no existe.",
    };
  }

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export default async function SlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="relative">
      {slug === "oler-bien-siempre" && <FAQSchema />}
      {slug === "hiperhidrosis" && <FAQSchemaHiperhidrosis />}
      {slug === "cuidado-piel-hombre" && <FAQSchemaCuidadoPielHombre />}
      {children}
    </div>
  );
}
