import Link from "next/link";

export default function Secciones() {
  return (
    <div className="w-full space-y-20 py-16">
      {/* Sección "Principales hábitos" */}
      <section id="principales-habitos" className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Principales hábitos
          </h2>
          <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Hábito 1 */}
          <Link
            href="/habitos/oler-bien-siempre"
            className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg hover:shadow-lg transition group"
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold group-hover:scale-110 transition">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Oler bien siempre
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Guía completa con 10 hábitos diarios para mantener un aroma
                  fresco todo el día. Incluye rutina de higiene, aplicación de
                  perfume y productos recomendados.
                </p>
              </div>
            </div>
          </Link>

          {/* Hábito 2 */}
          <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Rutina matutina
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Estructura tu mañana con hábitos que aumentan la productividad
                  y el bienestar. Desde hidratación hasta planificación del día.
                </p>
              </div>
            </div>
          </div>

          {/* Hábito 3 */}
          <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Ejercicio regular
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Cómo crear una rutina de ejercicio sostenible que se adapte a
                  tu estilo de vida. Sin gimnasio, sin excusas.
                </p>
              </div>
            </div>
          </div>

          {/* Hábito 4 */}
          <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Alimentación consciente
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Hábitos alimentarios que mejoran tu energía, digestión y
                  bienestar general. Sin dietas extremas.
                </p>
              </div>
            </div>
          </div>

          {/* Hábito 5 */}
          <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                5
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Sueño de calidad
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Optimiza tu descanso con hábitos que mejoran la calidad del
                  sueño. Despierta renovado y con más energía.
                </p>
              </div>
            </div>
          </div>

          {/* Hábito 6 */}
          <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                6
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Cuidado de la piel
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Rutina básica de cuidado facial para hombres. Productos
                  esenciales y técnicas simples para una piel saludable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección "Recomendaciones" */}
      <section id="recomendaciones" className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Recomendaciones
          </h2>
          <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
        </div>

        <div className="space-y-6">
          {/* Recomendación 1 */}
          <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg hover:shadow-lg transition">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Productos esenciales para empezar
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Una selección curada de productos básicos que todo hombre
                  debería tener. Sin marcas caras, solo calidad y efectividad.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-gray-900 font-bold mt-1">•</span>
                    <span>Jabón neutro pH balanceado (€5-15)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-900 font-bold mt-1">•</span>
                    <span>Crema hidratante sin fragancia (€10-25)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-900 font-bold mt-1">•</span>
                    <span>Desodorante/antitranspirante de calidad (€8-20)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gray-900 font-bold mt-1">•</span>
                    <span>Perfume EDP de larga duración (€30-100+)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Recomendación 2 */}
          <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg hover:shadow-lg transition">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Rutina de 7 días para probar
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Un plan de acción semanal que puedes empezar hoy. Cada día
                  incluye un hábito nuevo y fácil de implementar.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
                  <p className="text-gray-800 font-medium mb-2">
                    ¿Por qué 7 días?
                  </p>
                  <p className="text-gray-700 text-sm">
                    Los estudios muestran que 7 días son suficientes para
                    experimentar los primeros beneficios y crear el impulso
                    necesario para continuar.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Recomendación 3 */}
          <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg hover:shadow-lg transition">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Checklist descargable
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Descarga nuestro checklist gratuito con los 10 hábitos
                  esenciales para oler bien todo el día. Incluye tabla de
                  seguimiento para 7 días.
                </p>
                <Link
                  href="/habitos/oler-bien-siempre#checklist-gratuito"
                  className="inline-block px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition"
                >
                  Descargar checklist →
                </Link>
              </div>
            </div>
          </div>

          {/* Recomendación 4 */}
          <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg hover:shadow-lg transition">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Errores comunes a evitar
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Los 5 errores más frecuentes que impiden que los hábitos se
                  mantengan. Aprende de los errores de otros para acelerar tu
                  progreso.
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold mt-1">✗</span>
                    <span>Empezar con demasiados hábitos a la vez</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold mt-1">✗</span>
                    <span>Buscar motivación en lugar de disciplina</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600 font-bold mt-1">✗</span>
                    <span>No tener un plan para los días difíciles</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección "Guías científicas" */}
      <section id="guias-cientificas" className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Guías científicas
          </h2>
          <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Contenido basado en evidencia científica, explicado de forma clara y
            práctica. Sin jerga técnica, solo información útil.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Guía 1 */}
          <Link
            href="/habitos/oler-bien-siempre"
            className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg hover:shadow-lg transition group"
          >
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full">
                Ciencia aplicada
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition">
              Por qué tu perfume no dura: la ciencia detrás
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Entiende los tres factores principales que determinan cuánto dura
              una fragancia: bacterias y sudor, pH de la piel, y aplicación
              correcta. Basado en estudios de dermatología y química de
              fragancias.
            </p>
            <div className="flex items-center text-gray-900 font-semibold group-hover:underline">
              Leer guía completa →
            </div>
          </Link>

          {/* Guía 2 */}
          <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg hover:shadow-lg transition">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm font-semibold rounded-full">
                Neurociencia
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Cómo se forman los hábitos en el cerebro
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Explicación sencilla del ciclo del hábito: señal, rutina y
              recompensa. Cómo tu cerebro crea bucles neuronales y por qué
              algunos hábitos son más fáciles de mantener que otros.
            </p>
            <div className="flex items-center text-gray-600 text-sm">
              Próximamente
            </div>
          </div>

          {/* Guía 3 */}
          <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg hover:shadow-lg transition">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 text-sm font-semibold rounded-full">
                Fisiología
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              El pH de la piel y su impacto en el cuidado personal
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Por qué el pH de tu piel (idealmente 5.5) es crucial para el
              cuidado personal. Cómo los productos incorrectos alteran este
              equilibrio y qué puedes hacer para mantenerlo.
            </p>
            <div className="flex items-center text-gray-600 text-sm">
              Próximamente
            </div>
          </div>

          {/* Guía 4 */}
          <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-lg hover:shadow-lg transition">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-orange-100 text-orange-800 text-sm font-semibold rounded-full">
                Psicología
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              La regla de los 2 minutos: por qué funciona
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              La ciencia detrás de reducir la fricción inicial. Por qué empezar
              pequeño elimina la resistencia mental y cómo los micro-hábitos se
              convierten en cambios duraderos.
            </p>
            <div className="flex items-center text-gray-600 text-sm">
              Próximamente
            </div>
          </div>
        </div>

        {/* CTA adicional */}
        <div className="mt-12 bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            ¿Tienes una pregunta específica?
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Todas nuestras guías están basadas en evidencia científica y
            explicadas de forma práctica. Si hay un tema que te interese
            especialmente, podemos crear una guía detallada.
          </p>
          <Link
            href="/habitos"
            className="inline-block px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Ver todas las guías →
          </Link>
        </div>
      </section>
    </div>
  );
}
