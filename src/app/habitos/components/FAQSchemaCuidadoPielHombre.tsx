export default function FAQSchemaCuidadoPielHombre() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "¿Realmente necesito una rutina de cuidado de la piel?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí, incluso una rutina básica de 3 pasos (limpiar, hidratar, proteger del sol) puede hacer una gran diferencia. La piel es el órgano más grande del cuerpo y requiere cuidado regular para mantenerse saludable. Una rutina simple de 5 minutos por la mañana y noche es suficiente para la mayoría de los hombres.",
        },
      },
      {
        "@type": "Question",
        name: "¿Puedo usar productos de mujeres?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Técnicamente sí, ya que los ingredientes activos son similares. Sin embargo, los productos para hombres suelen estar formulados para piel más grasa y gruesa, y pueden tener texturas más ligeras y fragancias más masculinas. Si un producto de mujeres funciona para ti, no hay problema en usarlo.",
        },
      },
      {
        "@type": "Question",
        name: "¿Cuánto tiempo tarda en verse resultados?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Los resultados inmediatos incluyen piel más limpia y suave. Para mejoras más significativas (reducción de acné, mejor textura, menos manchas), generalmente se necesitan 4-8 semanas de uso consistente. El protector solar previene daños futuros, pero los beneficios anti-envejecimiento se ven a largo plazo.",
        },
      },
      {
        "@type": "Question",
        name: "¿Necesito productos caros para ver resultados?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No necesariamente. Los ingredientes activos son lo más importante, no el precio. Muchos productos de farmacia o marcas accesibles funcionan muy bien. Lo más importante es usar productos consistentemente y elegir los adecuados para tu tipo de piel. Invierte especialmente en un buen protector solar.",
        },
      },
      {
        "@type": "Question",
        name: "¿Qué pasa si tengo acné?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "El acné requiere una rutina específica. Usa limpiadores con ácido salicílico o peróxido de benzoilo, hidratantes oil-free, y protector solar no comedogénico. Evita exfoliar demasiado y no toques o revientes los granos. Si el acné es persistente o severo, consulta con un dermatólogo para tratamientos más fuertes como retinoides tópicos o medicamentos orales.",
        },
      },
      {
        "@type": "Question",
        name: "¿Debo usar diferentes productos para día y noche?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No es estrictamente necesario, pero puede ser beneficioso. Por la mañana, enfócate en protección (protector solar). Por la noche, puedes usar productos más activos como retinol o exfoliantes que pueden hacer la piel más sensible al sol. La rutina básica (limpiar + hidratar) puede ser la misma, solo agrega protector solar por la mañana.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(faqSchema),
      }}
    />
  );
}

