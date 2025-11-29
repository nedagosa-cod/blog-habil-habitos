export default function FAQSchema() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "¿Por qué dejo de oler bien a las pocas horas?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Generalmente se debe a una combinación de factores: bacterias en la piel que descomponen el sudor, pH de la piel desequilibrado, o aplicación incorrecta del perfume. Siguiendo los hábitos de esta guía, especialmente la higiene adecuada y la hidratación post-ducha, puedes extender significativamente la duración del aroma.",
        },
      },
      {
        "@type": "Question",
        name: "¿Puedo oler bien sin perfume?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí, absolutamente. Si sigues una rutina de higiene adecuada, mantienes tu piel hidratada, usas desodorante correctamente y cuidas tu alimentación, puedes tener un olor corporal limpio y agradable sin necesidad de perfume. El perfume debe ser el toque final, no la solución principal.",
        },
      },
      {
        "@type": "Question",
        name: "¿Los alimentos afectan mi olor corporal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sí, los alimentos que consumes se eliminan parcialmente a través del sudor. Alimentos como ajo, cebolla, alcohol y carne roja en exceso pueden crear compuestos que producen olores más fuertes. Por otro lado, frutas, verduras frescas y agua abundante pueden ayudar a mantener un olor más limpio.",
        },
      },
      {
        "@type": "Question",
        name: "¿Qué jabones debo evitar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Evita jabones con pH muy alto (superior a 7), con fragancias muy agresivas, o que resequen demasiado la piel. Estos pueden alterar el equilibrio natural de tu piel y crear un ambiente propicio para el crecimiento de bacterias. Prefiere jabones neutros o con pH balanceado (5-6).",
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

