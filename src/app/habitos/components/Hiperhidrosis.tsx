"use client";

import Link from "next/link";

export default function Hiperhidrosis() {
  return (
    <article className="min-h-screen">
      {/* Hero Section con H1, Intro y CTA */}
      <header className="bg-linear-to-b from-gray-900 to-gray-800 text-white py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-center mb-6">
            Hiperhidrosis: qué hacer si sudas excesivamente
          </h1>

          <div className="flex flex-col md:flex-row gap-8 items-center mt-10">
            <div className="flex-1">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Si sudas mucho más de lo normal, incluso en reposo o con
                temperaturas frescas, podrías tener hiperhidrosis. Esta guía
                completa te explica qué es, por qué ocurre, y los tratamientos
                disponibles para controlar la sudoración excesiva y recuperar tu
                calidad de vida.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-16 space-y-20">
        {/* H2 - Resumen en 60 segundos */}
        <section id="resumen-rapido" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Resumen en 60 segundos
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 md:p-8 rounded-r-lg">
            <ul className="space-y-3 text-gray-800 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  La hiperhidrosis es una condición médica que causa sudoración
                  excesiva, más allá de lo necesario para regular la temperatura
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Puede ser primaria (sin causa conocida) o secundaria (causada
                  por otra condición médica)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Los tratamientos incluyen antitranspirantes clínicos,
                  medicamentos tópicos, iontoforesis, toxina botulínica y
                  cirugía
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Consulta con un dermatólogo si la sudoración excesiva afecta
                  tu vida diaria, trabajo o relaciones sociales
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* H2 - ¿Qué es la hiperhidrosis? */}
        <section id="que-es" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Qué es la hiperhidrosis?
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              La hiperhidrosis es una condición médica caracterizada por una
              sudoración excesiva e incontrolable que va más allá de lo necesario
              para regular la temperatura corporal. Afecta aproximadamente al 3%
              de la población y puede impactar significativamente la calidad de
              vida, causando incomodidad social, problemas en el trabajo y
              dificultades en las relaciones personales.
            </p>

            <p className="text-lg leading-relaxed">
              A diferencia de la sudoración normal que ocurre como respuesta al
              calor, ejercicio o estrés, la hiperhidrosis puede ocurrir sin
              ningún desencadenante aparente. Las áreas más comúnmente afectadas
              son las axilas, las palmas de las manos, las plantas de los pies y
              la cara.
            </p>
          </div>
        </section>

        {/* H2 - Tipos de hiperhidrosis */}
        <section id="tipos" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tipos de hiperhidrosis
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Hiperhidrosis primaria (focal)
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Es el tipo más común y generalmente comienza en la infancia o
                adolescencia. No tiene una causa médica subyacente conocida y
                suele afectar áreas específicas del cuerpo como:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Axilas (hiperhidrosis axilar)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Palmas de las manos (hiperhidrosis palmar)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Plantas de los pies (hiperhidrosis plantar)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Cara y cuero cabelludo</span>
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                La hiperhidrosis primaria suele ser simétrica (afecta ambos
                lados del cuerpo por igual) y puede tener un componente
                genético, ya que a menudo hay antecedentes familiares.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Hiperhidrosis secundaria (generalizada)
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Este tipo es menos común y generalmente es causado por una
                condición médica subyacente o como efecto secundario de
                medicamentos. A diferencia de la primaria, suele afectar todo el
                cuerpo. Algunas causas comunes incluyen:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Trastornos endocrinos (hipertiroidismo, diabetes)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Menopausia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Obesidad</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Infecciones</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Medicamentos (antidepresivos, insulina, etc.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>Abstinencia de alcohol o drogas</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* H2 - Síntomas y diagnóstico */}
        <section id="sintomas" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Síntomas y diagnóstico
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              Los síntomas de hiperhidrosis pueden variar en intensidad, pero
              generalmente incluyen:
            </p>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <ul className="space-y-3 text-gray-800 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>
                    Sudoración visible que empapa la ropa, incluso en reposo
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>
                    Sudoración que interfiere con actividades diarias (escribir,
                    usar el teléfono, dar la mano)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>
                    Piel blanda, blanca o descamada en las áreas afectadas
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>
                    Infecciones cutáneas recurrentes (hongos, bacterias)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>
                    Evitar contacto físico o situaciones sociales por vergüenza
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-bold mt-1">•</span>
                  <span>
                    Cambiar de ropa varias veces al día debido a la sudoración
                  </span>
                </li>
              </ul>
            </div>

            <p className="text-lg leading-relaxed">
              Para diagnosticar la hiperhidrosis, un dermatólogo realizará una
              evaluación clínica y puede usar pruebas como el{" "}
              <strong>test de almidón-yodo</strong> o el{" "}
              <strong>test gravimétrico</strong> para medir la cantidad de
              sudor. También revisará tu historial médico para descartar causas
              secundarias.
            </p>
          </div>
        </section>

        {/* H2 - Tratamientos disponibles */}
        <section id="tratamientos" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tratamientos disponibles
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="space-y-8">
            {/* Tratamiento 1 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Antitranspirantes clínicos
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Los antitranspirantes con mayor concentración de cloruro de
                    aluminio (10-20%) son el primer paso en el tratamiento. Se
                    aplican por la noche en la piel completamente seca y se
                    lavan por la mañana. Pueden causar irritación inicial, pero
                    suele mejorar con el uso continuo.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    <strong>Efectividad:</strong> 60-80% de reducción en la
                    sudoración para casos leves a moderados.
                  </p>
                </div>
              </div>
            </div>

            {/* Tratamiento 2 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Iontoforesis
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Este tratamiento utiliza una corriente eléctrica suave para
                    bloquear temporalmente las glándulas sudoríparas. Se realiza
                    en casa con un dispositivo especial. Las sesiones iniciales
                    son diarias (20-30 minutos) y luego se reducen a 2-3 veces
                    por semana para mantenimiento.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    <strong>Efectividad:</strong> 80-90% de reducción,
                    especialmente efectivo para manos y pies. Puede requerir
                    sesiones de mantenimiento continuas.
                  </p>
                </div>
              </div>
            </div>

            {/* Tratamiento 3 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Toxina botulínica (Botox)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Las inyecciones de toxina botulínica bloquean temporalmente
                    los nervios que estimulan las glándulas sudoríparas. El
                    procedimiento se realiza en consultorio y puede causar
                    molestias leves. Los efectos duran entre 6-12 meses.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    <strong>Efectividad:</strong> 80-90% de reducción. Muy
                    efectivo para axilas, manos y pies. Requiere reinyecciones
                    periódicas.
                  </p>
                </div>
              </div>
            </div>

            {/* Tratamiento 4 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Medicamentos orales (anticolinérgicos)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Medicamentos como el glicopirrolato o la oxibutinina pueden
                    reducir la sudoración en todo el cuerpo. Sin embargo, pueden
                    causar efectos secundarios como sequedad de boca, visión
                    borrosa, estreñimiento y retención urinaria.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    <strong>Efectividad:</strong> Variable, generalmente
                    reservado para casos severos o cuando otros tratamientos no
                    funcionan.
                  </p>
                </div>
              </div>
            </div>

            {/* Tratamiento 5 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  5
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Cirugía (simpatectomía torácica)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Procedimiento quirúrgico que corta o destruye los nervios
                    que controlan la sudoración. Se realiza mediante cirugía
                    endoscópica mínimamente invasiva. Es un tratamiento
                    permanente pero puede causar sudoración compensatoria en
                    otras áreas del cuerpo.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    <strong>Efectividad:</strong> 95-98% de reducción en el área
                    tratada. Generalmente reservado para casos muy severos que
                    no responden a otros tratamientos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* H2 - Consejos para el día a día */}
        <section id="consejos" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Consejos para el día a día
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="space-y-4">
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="font-bold text-blue-900 mb-2">
                Ropa adecuada
              </p>
              <p className="text-gray-700">
                Usa ropa de materiales transpirables como algodón, lino o
                tejidos técnicos que absorben la humedad. Evita materiales
                sintéticos que atrapan el sudor. Considera usar camisetas
                interiores o protectores de axilas.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="font-bold text-blue-900 mb-2">
                Higiene personal
              </p>
              <p className="text-gray-700">
                Dúchate diariamente con agua tibia y jabón antibacteriano.
                Seca completamente tu piel, especialmente entre los dedos y
                pliegues. Cambia de ropa y calcetines varias veces al día si es
                necesario.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="font-bold text-blue-900 mb-2">
                Manejo del estrés
              </p>
              <p className="text-gray-700">
                El estrés y la ansiedad pueden empeorar la sudoración. Practica
                técnicas de relajación como meditación, respiración profunda o
                yoga. Considera terapia o asesoramiento si la hiperhidrosis está
                afectando tu bienestar emocional.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="font-bold text-blue-900 mb-2">
                Alimentación
              </p>
              <p className="text-gray-700">
                Evita alimentos picantes, cafeína y alcohol, que pueden aumentar
                la sudoración. Mantén una dieta equilibrada y bebe suficiente
                agua para mantenerte hidratado.
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="font-bold text-blue-900 mb-2">
                Productos de apoyo
              </p>
              <p className="text-gray-700">
                Lleva toallitas húmedas, talco para pies, y una camiseta de
                repuesto cuando sea posible. Usa zapatos de materiales
                transpirables y considera usar plantillas absorbentes.
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Cuándo consultar a un médico */}
        <section id="cuando-consultar" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cuándo consultar a un médico
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-600 p-6 md:p-8 rounded-r-lg">
            <p className="text-gray-800 text-lg leading-relaxed mb-4">
              Debes consultar con un dermatólogo si experimentas:
            </p>
            <ul className="space-y-2 text-gray-700 mb-4">
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold mt-1">•</span>
                <span>
                  Sudoración excesiva que interfiere con tus actividades diarias
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold mt-1">•</span>
                <span>
                  Sudoración que causa angustia emocional o problemas sociales
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold mt-1">•</span>
                <span>
                  Sudoración nocturna excesiva (puede indicar una causa
                  secundaria)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold mt-1">•</span>
                <span>
                  Cambios repentinos en los patrones de sudoración
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600 font-bold mt-1">•</span>
                <span>
                  Infecciones cutáneas recurrentes en áreas de sudoración
                  excesiva
                </span>
              </li>
            </ul>
            <p className="text-gray-800 text-lg leading-relaxed">
              Un dermatólogo puede diagnosticar correctamente tu condición,
              descartar causas secundarias y recomendarte el tratamiento más
              adecuado para tu caso específico.
            </p>
          </div>
        </section>

        {/* H2 - FAQ */}
        <section id="faq" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Preguntas frecuentes
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿La hiperhidrosis es hereditaria?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Sí, la hiperhidrosis primaria tiene un componente genético. Si
                tienes un familiar cercano con hiperhidrosis, tienes mayor
                probabilidad de desarrollarla. Aproximadamente el 30-50% de las
                personas con hiperhidrosis primaria tienen antecedentes
                familiares.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿La hiperhidrosis desaparece con el tiempo?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                La hiperhidrosis primaria generalmente no desaparece por sí sola
                y puede persistir toda la vida si no se trata. Sin embargo, con
                el tratamiento adecuado, la mayoría de las personas pueden
                controlar significativamente sus síntomas y mejorar su calidad de
                vida.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Los antitranspirantes clínicos son seguros?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Sí, los antitranspirantes con cloruro de aluminio son seguros
                cuando se usan según las indicaciones. Pueden causar irritación
                inicial en algunas personas, pero esto generalmente mejora con
                el uso continuo. Si experimentas irritación severa, consulta
                con tu dermatólogo.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Qué es la sudoración compensatoria después de la cirugía?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                La sudoración compensatoria es un efecto secundario de la
                simpatectomía donde otras áreas del cuerpo (como el tronco,
                espalda o muslos) comienzan a sudar más para compensar la
                reducción de sudoración en el área tratada. Ocurre en
                aproximadamente el 50-80% de los pacientes y puede ser tan
                molesta como la hiperhidrosis original.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Puedo hacer ejercicio si tengo hiperhidrosis?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Sí, puedes y debes hacer ejercicio. El ejercicio regular puede
                ayudar a reducir el estrés, que puede empeorar la sudoración.
                Usa ropa transpirable, mantén una buena hidratación y dúchate
                inmediatamente después del ejercicio. Si tu hiperhidrosis es
                severa, considera usar productos adicionales como protectores de
                axilas o ropa técnica.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿La hiperhidrosis afecta solo a los hombres?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                No, la hiperhidrosis afecta tanto a hombres como a mujeres por
                igual. No hay diferencia significativa en la prevalencia entre
                géneros. Sin embargo, las mujeres pueden ser más propensas a
                buscar tratamiento debido a preocupaciones estéticas y sociales.
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Artículos relacionados */}
        <section id="articulos-relacionados" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Artículos relacionados
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/habitos/oler-bien-siempre"
              className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Cómo oler bien todo el día: guía práctica + checklist
              </h3>
              <p className="text-gray-600">
                Guía completa con 10 hábitos reales para oler bien siempre,
                explicaciones científicas y productos que funcionan.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}

