import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hábitos para Hombres: Guía Completa de Técnicas y Estrategias",
  description:
    "Descubre las mejores técnicas para construir y mantener hábitos efectivos. Guía práctica enfocada en hombres que buscan mejorar su productividad, salud y bienestar personal.",
  keywords: [
    "hábitos para hombres",
    "cómo mantener hábitos",
    "técnicas de productividad",
    "construcción de hábitos",
    "disciplina personal",
    "rutinas masculinas",
  ],
  openGraph: {
    title: "Hábitos para Hombres: Guía Completa de Técnicas y Estrategias",
    description:
      "Descubre las mejores técnicas para construir y mantener hábitos efectivos. Guía práctica enfocada en hombres.",
    type: "website",
  },
};

export default function HabitosPage() {
  return (
    <main className="min-h-screen relative">
      {/* Hero Section */}
      <header className="bg-linear-to-b from-gray-900 to-gray-800 text-white py-20 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight dark:text-white">
            Hábitos para Hombres: La Guía Definitiva
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed dark:text-gray-400">
            Técnicas comprobadas para construir y mantener hábitos que
            transforman tu vida. Sin teorías complicadas, solo resultados.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <article className="max-w-6xl mx-auto px-6 py-16">
        {/* Introduction */}
        <section className="mb-20">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6 dark:text-gray-400">
              Los hábitos son la base sobre la que construimos nuestra vida.
              Para los hombres que buscan mejorar su productividad, salud y
              bienestar, dominar el arte de construir y mantener hábitos no es
              opcional—es esencial.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed dark:text-gray-400">
              Esta guía te proporciona las técnicas más efectivas, respaldadas
              por la ciencia y probadas en la práctica, para que puedas
              implementar cambios duraderos en tu vida.
            </p>
          </div>

          {/* Image Placeholder */}
          <div className="mt-12 mb-16">
            <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-lg dark:text-gray-400">
                [Imagen: Hombre ejecutando rutina matutina o planificando
                hábitos]
              </span>
            </div>
          </div>
        </section>

        {/* Why Habits Matter */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 dark:text-white">
            Por Qué los Hábitos Importan
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 dark:text-white">
                Automatización del Éxito
              </h3>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                Los hábitos eliminan la necesidad de tomar decisiones
                constantes. Cuando una acción se convierte en hábito, tu cerebro
                la ejecuta automáticamente, liberando energía mental para
                decisiones más importantes.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 dark:text-white">
                Compuestos en el Tiempo
              </h3>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                Los pequeños cambios diarios se acumulan. Un hábito que parece
                insignificante hoy puede transformar completamente tu vida en un
                año. La clave está en la consistencia, no en la intensidad.
              </p>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="mt-12">
            <div className="w-full h-80 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-lg dark:text-gray-400">
                [Imagen: Gráfico o visualización del efecto compuesto de los
                hábitos]
              </span>
            </div>
          </div>
        </section>

        {/* Core Techniques */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 dark:text-white">
            Técnicas Fundamentales para Mantener Hábitos
          </h2>

          <div className="space-y-16">
            {/* Technique 1 */}
            <div className="border-l-4 border-gray-900 pl-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 dark:text-white">
                1. El Método de la Cadena (Habit Stacking)
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6 dark:text-gray-400">
                Conecta tu nuevo hábito con uno existente. En lugar de intentar
                recordar hacer algo nuevo, úsalo como ancla para tu hábito
                anterior. La fórmula es simple:{" "}
                <strong className="text-gray-900 dark:text-white">
                  &quot;Después de [hábito actual], haré [nuevo hábito]&quot;
                </strong>
                .
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <p className="text-gray-800 font-medium mb-2 dark:text-white">
                  Ejemplo práctico:
                </p>
                <p className="text-gray-700 dark:text-gray-400">
                  &quot;Después de cepillarme los dientes por la mañana, haré 10
                  flexiones&quot; o &quot;Después de tomar mi café, escribiré en
                  mi diario durante 5 minutos&quot;.
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                Esta técnica funciona porque aprovecha los patrones neuronales
                ya establecidos en tu cerebro, haciendo que el nuevo hábito sea
                más fácil de recordar y ejecutar.
              </p>
            </div>

            {/* Image Placeholder */}
            <div className="w-full h-72 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-lg dark:text-gray-400">
                [Imagen: Diagrama visual del habit stacking o cadena de hábitos]
              </span>
            </div>

            {/* Technique 2 */}
            <div className="border-l-4 border-gray-900 pl-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 dark:text-white">
                2. La Regla de los 2 Minutos
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6 dark:text-gray-400">
                El mayor enemigo de los hábitos es la resistencia inicial. La
                regla de los 2 minutos establece que cualquier hábito nuevo debe
                poder completarse en menos de 2 minutos. Esto elimina las
                excusas y reduce la fricción mental.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <p className="text-gray-800 font-medium mb-2 dark:text-white">
                  Versión de 2 minutos:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 dark:text-gray-400">
                  <li>
                    &quot;Leer un libro&quot; → &quot;Leer una página&quot;
                  </li>
                  <li>
                    &quot;Hacer ejercicio&quot; → &quot;Ponerse la ropa de
                    entrenar&quot;
                  </li>
                  <li>
                    &quot;Escribir un artículo&quot; → &quot;Escribir una
                    oración&quot;
                  </li>
                </ul>
              </div>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400  ">
                Una vez que comienzas, es más fácil continuar. El objetivo no es
                hacer mucho, sino establecer el patrón. Con el tiempo,
                naturalmente querrás hacer más.
              </p>
            </div>

            {/* Technique 3 */}
            <div className="border-l-4 border-gray-900 pl-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 dark:text-white">
                3. Diseño del Entorno
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6 dark:text-gray-400">
                Tu entorno físico tiene más poder sobre tus hábitos de lo que
                crees. Diseña tu espacio para hacer los buenos hábitos obvios y
                los malos hábitos invisibles.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3 dark:text-white">
                    Hacer hábitos obvios:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 dark:text-gray-400">
                    <li>Deja tu ropa de entrenar visible la noche anterior</li>
                    <li>Coloca tu libro en la mesita de noche</li>
                    <li>Prepara tu espacio de trabajo antes de dormir</li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3 dark:text-white">
                    Hacer malos hábitos invisibles:
                  </h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 dark:text-gray-400">
                    <li>Guarda el teléfono en otra habitación por la noche</li>
                    <li>
                      Elimina aplicaciones distractoras de tu pantalla principal
                    </li>
                    <li>No compres alimentos que saboteen tus objetivos</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="w-full h-72 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-lg dark:text-gray-400">
                [Imagen: Comparación de espacios organizados vs desorganizados]
              </span>
            </div>

            {/* Technique 4 */}
            <div className="border-l-4 border-gray-900 pl-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 dark:text-white">
                4. Seguimiento y Medición
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6 dark:text-gray-400">
                Lo que se mide, se mejora. Llevar un registro visual de tus
                hábitos crea responsabilidad y te permite ver tu progreso. El
                simple acto de marcar un día como completado activa los
                circuitos de recompensa en tu cerebro.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <p className="text-gray-800 font-medium mb-3 dark:text-white">
                  Métodos efectivos de seguimiento:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 dark:text-gray-400">
                  <li>
                    <strong>Calendario físico:</strong> Marca una X cada día que
                    completes el hábito
                  </li>
                  <li>
                    <strong>Aplicaciones:</strong> Usa apps como Habitica,
                    Streaks o simplemente un calendario digital
                  </li>
                  <li>
                    <strong>Diario:</strong> Escribe brevemente cada día sobre
                    tu progreso
                  </li>
                </ul>
              </div>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                La clave es mantener la cadena. No rompas la cadena. Si fallas
                un día, no falles dos días seguidos. La perfección no es el
                objetivo; la consistencia lo es.
              </p>
            </div>

            {/* Technique 5 */}
            <div className="border-l-4 border-gray-900 pl-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 dark:text-white">
                5. Identidad sobre Resultados
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6 dark:text-gray-400">
                Los hábitos más duraderos se construyen desde la identidad, no
                desde los resultados. En lugar de decir &quot;quiero perder
                peso&quot;, di &quot;soy una persona que se cuida&quot;. En
                lugar de &quot;quiero leer más&quot;, di &quot;soy un
                lector&quot;.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <p className="text-gray-800 font-medium mb-3 dark:text-white">
                  Cambio de mentalidad:
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="text-gray-600 text-sm mb-1 dark:text-gray-400">
                      ❌ Enfoque en resultado:
                    </p>
                    <p className="text-gray-700 dark:text-gray-400">
                      &quot;Quiero hacer ejercicio 3 veces por semana&quot;
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm mb-1 font-medium dark:text-white">
                      ✅ Enfoque en identidad:
                    </p>
                    <p className="text-gray-700 dark:text-gray-400">
                      &quot;Soy una persona activa que prioriza su salud&quot;
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                Cada acción que tomas es un voto por el tipo de persona que
                quieres convertirte. No se trata de hacer algo una vez, sino de
                ser alguien que hace eso consistentemente.
              </p>
            </div>
          </div>
        </section>

        {/* Common Mistakes */}
        <section className="mb-20 bg-gray-50 p-10 rounded-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 dark:text-white">
            Errores Comunes al Construir Hábitos
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 dark:text-white">
                ❌ Empezar demasiado grande
              </h3>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                Intentar cambiar todo de una vez es una receta para el fracaso.
                El cerebro humano tiene una capacidad limitada para el cambio.
                Enfócate en un solo hábito a la vez hasta que se vuelva
                automático.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 dark:text-white">
                ❌ No tener un plan para los días difíciles
              </h3>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                Los días malos llegarán. Si no tienes un plan de contingencia,
                un día difícil puede convertirse en una semana perdida. Define
                tu &quot;versión mínima&quot; del hábito para esos días.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 dark:text-white">
                ❌ Buscar motivación en lugar de disciplina
              </h3>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                La motivación es temporal. La disciplina es lo que te mantiene
                cuando la motivación se va. No esperes a sentirte motivado;
                actúa independientemente de cómo te sientas.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 dark:text-white">
                ❌ Perfeccionismo
              </h3>
              <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                &quot;Todo o nada&quot; es el enemigo del progreso. Un día
                perdido no arruina todo. Lo que arruina todo es dejar de
                intentar después de un desliz. La consistencia imperfecta supera
                a la perfección intermitente.
              </p>
            </div>
          </div>
        </section>

        {/* Implementation Strategy */}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 dark:text-white">
            Estrategia de Implementación: Plan de 30 Días
          </h2>
          <div className="bg-gray-900 text-white p-10 rounded-lg mb-8">
            <h3 className="text-2xl font-bold mb-6 dark:text-white">
              Semana 1-2: Establecimiento
            </h3>
            <ul className="space-y-3 text-gray-200 dark:text-gray-400">
              <li className="flex items-start">
                <span className="mr-3 font-bold">1.</span>
                <span>
                  Elige UN solo hábito. No más. Debe ser tan pequeño que sea
                  imposible fallar.
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold">2.</span>
                <span>
                  Conéctalo con un hábito existente usando el método de la
                  cadena.
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold">3.</span>
                <span>
                  Diseña tu entorno para hacerlo obvio. Prepara todo la noche
                  anterior.
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold">4.</span>
                <span>
                  Comienza con la versión de 2 minutos. No hagas más, incluso si
                  sientes que puedes.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 p-10 rounded-lg mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 dark:text-white">
              Semana 3-4: Consolidación
            </h3>
            <ul className="space-y-3 text-gray-700 dark:text-gray-400">
              <li className="flex items-start">
                <span className="mr-3 font-bold text-gray-900">5.</span>
                <span>
                  Mantén tu registro diario. No rompas la cadena. Si fallas,
                  vuelve al día siguiente sin culpa.
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold text-gray-900">6.</span>
                <span>
                  Gradualmente, aumenta la duración o intensidad, pero solo si
                  el hábito ya se siente automático.
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold text-gray-900">7.</span>
                <span>
                  Reflexiona sobre tu identidad. ¿Te estás convirtiendo en la
                  persona que quieres ser?
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 font-bold text-gray-900">8.</span>
                <span>
                  Después de 30 días, evalúa. Si el hábito es automático, puedes
                  considerar agregar otro. Si no, continúa trabajando en este.
                </span>
              </li>
            </ul>
          </div>

          {/* Image Placeholder */}
          <div className="w-full h-80 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 text-lg dark:text-gray-400">
              [Imagen: Calendario de 30 días con progreso visual o infografía
              del plan]
            </span>
          </div>
        </section>

        {/* Habit Categories */}
        <section id="categorias" className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 dark:text-white">
            Categorías de Hábitos Esenciales
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 dark:text-white">
                Salud Física
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-400">
                <li>• Ejercicio regular</li>
                <li>• Hidratación adecuada</li>
                <li>• Sueño de calidad</li>
                <li>• Alimentación consciente</li>
              </ul>
            </div>
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 dark:text-white">
                Desarrollo Mental
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-400">
                <li>• Lectura diaria</li>
                <li>• Meditación o reflexión</li>
                <li>• Aprendizaje continuo</li>
                <li>• Escritura o journaling</li>
              </ul>
            </div>
            <div className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-gray-900 mb-4 dark:text-white">
                Productividad
              </h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-400">
                <li>• Planificación matutina</li>
                <li>• Gestión del tiempo</li>
                <li>• Eliminación de distracciones</li>
                <li>• Revisión vespertina</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gray-900 text-white p-12 rounded-lg text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 dark:text-white">
            Comienza Hoy, No Mañana
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto dark:text-gray-400">
            El mejor momento para empezar un hábito fue hace un año. El segundo
            mejor momento es ahora. Elige un hábito, aplica estas técnicas y
            transforma tu vida un día a la vez.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/habitos/oler-bien-siempre"
              className="px-8 py-4 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition dark:bg-gray-800 dark:text-white"
            >
              Ver Hábito: Oler Bien Siempre
            </Link>
            <Link
              href="/"
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition dark:border-gray-700 dark:text-gray-900"
            >
              Volver al Inicio
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
