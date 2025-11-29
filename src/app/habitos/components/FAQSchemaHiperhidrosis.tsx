export default function FAQSchemaHiperhidrosis() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "¿La hiperhidrosis es hereditaria?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí, la hiperhidrosis primaria tiene un componente genético. Si tienes un familiar cercano con hiperhidrosis, tienes mayor probabilidad de desarrollarla. Aproximadamente el 30-50% de las personas con hiperhidrosis primaria tienen antecedentes familiares.",
        },
      },
      {
        "@type": "Question",
        name: "¿La hiperhidrosis desaparece con el tiempo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "La hiperhidrosis primaria generalmente no desaparece por sí sola y puede persistir toda la vida si no se trata. Sin embargo, con el tratamiento adecuado, la mayoría de las personas pueden controlar significativamente sus síntomas y mejorar su calidad de vida.",
        },
      },
      {
        "@type": "Question",
        name: "¿Los antitranspirantes clínicos son seguros?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí, los antitranspirantes con cloruro de aluminio son seguros cuando se usan según las indicaciones. Pueden causar irritación inicial en algunas personas, pero esto generalmente mejora con el uso continuo. Si experimentas irritación severa, consulta con tu dermatólogo.",
        },
      },
      {
        "@type": "Question",
        name: "¿Qué es la sudoración compensatoria después de la cirugía?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "La sudoración compensatoria es un efecto secundario de la simpatectomía donde otras áreas del cuerpo (como el tronco, espalda o muslos) comienzan a sudar más para compensar la reducción de sudoración en el área tratada. Ocurre en aproximadamente el 50-80% de los pacientes y puede ser tan molesta como la hiperhidrosis original.",
        },
      },
      {
        "@type": "Question",
        name: "¿Puedo hacer ejercicio si tengo hiperhidrosis?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí, puedes y debes hacer ejercicio. El ejercicio regular puede ayudar a reducir el estrés, que puede empeorar la sudoración. Usa ropa transpirable, mantén una buena hidratación y dúchate inmediatamente después del ejercicio. Si tu hiperhidrosis es severa, considera usar productos adicionales como protectores de axilas o ropa técnica.",
        },
      },
      {
        "@type": "Question",
        name: "¿La hiperhidrosis afecta solo a los hombres?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, la hiperhidrosis afecta tanto a hombres como a mujeres por igual. No hay diferencia significativa en la prevalencia entre géneros. Sin embargo, las mujeres pueden ser más propensas a buscar tratamiento debido a preocupaciones estéticas y sociales.",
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

