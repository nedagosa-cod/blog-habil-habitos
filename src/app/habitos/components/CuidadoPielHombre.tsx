"use client";

import Link from "next/link";

export default function CuidadoPielHombre() {
  return (
    <article className="min-h-screen">
      {/* Hero Section con H1, Intro y CTA */}
      <header className="bg-linear-to-b from-gray-900 to-gray-800 text-white py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-center mb-6">
            Cuidado de la piel para hombres: guía básica
          </h1>

          <div className="flex flex-col md:flex-row gap-8 items-center mt-10">
            <div className="flex-1">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                El cuidado de la piel no es solo para mujeres. Una rutina
                básica de cuidado de la piel puede mejorar tu apariencia,
                prevenir problemas comunes y mantener tu piel saludable a largo
                plazo. Esta guía te enseña los fundamentos del cuidado de la
                piel masculina de forma simple y práctica.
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
                  Una rutina básica de cuidado de la piel consta de 3 pasos:
                  limpiar, hidratar y proteger del sol
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Los hombres tienen piel más gruesa y producen más sebo, por
                  lo que necesitan productos específicos
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  El protector solar es el producto más importante para prevenir
                  el envejecimiento y el cáncer de piel
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Una rutina simple de 5 minutos por la mañana y noche puede
                  hacer una gran diferencia
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* H2 - ¿Por qué los hombres necesitan cuidar su piel? */}
        <section id="por-que-cuidar" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué los hombres necesitan cuidar su piel?
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              La piel masculina tiene características únicas que requieren
              atención específica. Los hombres tienen piel aproximadamente 25%
              más gruesa que las mujeres, producen más sebo (aceite natural) y
              tienen más glándulas sudoríparas. Además, el afeitado diario puede
              causar irritación, cortes y problemas como la foliculitis.
            </p>

            <p className="text-lg leading-relaxed">
              Cuidar tu piel no es solo una cuestión estética. Una piel
              saludable es más resistente, se recupera mejor de lesiones y
              previene problemas a largo plazo como el envejecimiento
              prematuro, manchas solares y cáncer de piel.
            </p>

            {/* Espacio para imagen */}
            <div className="my-8 rounded-lg overflow-hidden bg-gray-100 aspect-video flex items-center justify-center">
              <p className="text-gray-400 text-center p-8">
                [Imagen: Comparación de piel masculina vs femenina o estructura
                de la piel]
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Tipos de piel */}
        <section id="tipos-piel" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tipos de piel: identifica el tuyo
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Piel grasa
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Características: Brillo excesivo, poros visibles, propensa a
                acné y puntos negros.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Necesita:</strong> Limpiadores con ácido salicílico,
                productos oil-free, exfoliación regular.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Piel seca
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Características: Sensación de tirantez, descamación, líneas
                finas más visibles.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Necesita:</strong> Limpiadores suaves, cremas
                hidratantes ricas, productos con ceramidas y ácido hialurónico.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Piel mixta
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Características: Zona T (frente, nariz, barbilla) grasa, mejillas
                secas o normales.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Necesita:</strong> Productos balanceados, tratamiento
                diferenciado por zonas.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Piel sensible
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                Características: Enrojecimiento, irritación fácil, reacciones a
                productos.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Necesita:</strong> Productos sin fragancia, fórmulas
                hipoalergénicas, ingredientes suaves.
              </p>
            </div>
          </div>

          {/* Espacio para imagen */}
          <div className="my-8 rounded-lg overflow-hidden bg-gray-100 aspect-video flex items-center justify-center">
            <p className="text-gray-400 text-center p-8">
              [Imagen: Guía visual de tipos de piel o diagrama de zonas del
              rostro]
            </p>
          </div>
        </section>

        {/* H2 - Rutina básica de cuidado de la piel */}
        <section id="rutina-basica" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Rutina básica de cuidado de la piel: 3 pasos esenciales
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="space-y-8">
            {/* Paso 1 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Limpiar
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Usa un limpiador facial dos veces al día (mañana y noche) para
                    eliminar suciedad, aceite y bacterias. Elige un limpiador
                    según tu tipo de piel: gel o espuma para piel grasa, crema
                    para piel seca. Evita jabones de barra que pueden resecar
                    demasiado la piel.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    <strong>Cómo hacerlo:</strong> Aplica el limpiador con agua
                    tibia, masajea suavemente en círculos durante 30-60
                    segundos, enjuaga completamente y seca con una toalla limpia
                    dando toques suaves (no frotar).
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 2 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Hidratar
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    La hidratación es esencial incluso si tienes piel grasa. Una
                    crema hidratante ayuda a mantener la barrera de la piel,
                    previene la pérdida de agua y mantiene la piel flexible. Para
                    piel grasa, usa gel o loción ligera. Para piel seca, cremas
                    más ricas.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    <strong>Cómo hacerlo:</strong> Aplica la crema hidratante
                    inmediatamente después de limpiar, cuando la piel está
                    ligeramente húmeda. Esto ayuda a sellar la humedad. Usa una
                    cantidad del tamaño de una moneda pequeña y distribúyela
                    uniformemente.
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 3 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Proteger del sol
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    El protector solar es el producto más importante para el
                    cuidado de la piel. Protege contra el cáncer de piel y previene
                    el 80% del envejecimiento prematuro (arrugas, manchas,
                    pérdida de elasticidad). Úsalo todos los días, incluso en
                    días nublados o en interiores cerca de ventanas.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    <strong>Cómo hacerlo:</strong> Aplica protector solar con FPS
                    30 o superior como último paso de tu rutina matutina. Usa
                    aproximadamente una cucharadita para el rostro y cuello.
                    Reaplica cada 2 horas si estás al sol directo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Espacio para imagen */}
          <div className="my-8 rounded-lg overflow-hidden bg-gray-100 aspect-video flex items-center justify-center">
            <p className="text-gray-400 text-center p-8">
              [Imagen: Infografía de la rutina de 3 pasos o antes/después]
            </p>
          </div>
        </section>

        {/* H2 - Rutina completa (avanzada) */}
        <section id="rutina-completa" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Rutina completa: pasos adicionales (opcionales)
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              Una vez que domines la rutina básica, puedes agregar estos pasos
              adicionales para resultados aún mejores:
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Exfoliación (1-2 veces por semana)
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Elimina células muertas, desbloquea poros y mejora la textura de
                la piel. Usa exfoliantes químicos (ácido glicólico, salicílico)
                o físicos (scrubs suaves). No exfolies más de 2-3 veces por
                semana para evitar irritación.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Sérum (opcional)
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Los sérum son productos concentrados con ingredientes activos.
                Aplica después de limpiar y antes de hidratar. Opciones
                populares: vitamina C (mañana, para brillo y protección),
                retinol (noche, para anti-envejecimiento), niacinamida (para
                poros y sebo).
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Contorno de ojos (opcional)
              </h3>
              <p className="text-gray-700 leading-relaxed">
                La piel alrededor de los ojos es más delgada y sensible. Una
                crema específica para esta zona puede ayudar con bolsas, ojeras
                y líneas finas. Aplica con el dedo anular dando toques suaves.
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Cuidado del afeitado */}
        <section id="afeitado" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cuidado del afeitado
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              El afeitado diario puede causar irritación, cortes y foliculitis.
              Sigue estos consejos para un afeitado más suave y menos
              problemático:
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 md:p-8 rounded-r-lg">
            <ul className="space-y-3 text-gray-800 text-lg">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>Prepara la piel:</strong> Aféitate después de la ducha
                  cuando la piel está caliente y los poros están abiertos. O
                  aplica una toalla caliente húmeda durante 2-3 minutos.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>Usa crema de afeitar:</strong> Nunca te afeites en
                  seco. Usa una crema o gel de afeitar de calidad que lubrique
                  la piel.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>Dirección del afeitado:</strong> Primero a favor del
                  vello, luego contra el vello si necesitas un afeitado más
                  cercano. No pases la navaja más de 2-3 veces por la misma
                  zona.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>Después del afeitado:</strong> Enjuaga con agua fría
                  para cerrar los poros, aplica un aftershave sin alcohol o una
                  crema hidratante calmante.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  <strong>Mantén las navajas limpias:</strong> Cambia las
                  cuchillas regularmente (cada 5-7 afeitados) y limpia la
                  navaja después de cada uso.
                </span>
              </li>
            </ul>
          </div>

          {/* Espacio para imagen */}
          <div className="my-8 rounded-lg overflow-hidden bg-gray-100 aspect-video flex items-center justify-center">
            <p className="text-gray-400 text-center p-8">
              [Imagen: Técnica de afeitado o productos de afeitado]
            </p>
          </div>
        </section>

        {/* H2 - Productos recomendados */}
        <section id="productos-recomendados" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Productos recomendados y por qué funcionan
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Limpiador facial
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Elimina suciedad, aceite y
                bacterias sin resecar la piel. Los limpiadores con pH balanceado
                (5-6) respetan la barrera natural de la piel.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo elegirlo:</strong> Gel o espuma para piel grasa,
                crema para piel seca, fórmulas sin fragancia para piel sensible.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €8-25
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Crema hidratante
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Mantiene la barrera de la
                piel, previene la pérdida de agua y mantiene la piel flexible y
                saludable.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo elegirlo:</strong> Gel o loción ligera para piel
                grasa, crema rica para piel seca. Busca ingredientes como ácido
                hialurónico, ceramidas o glicerina.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €10-40
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Protector solar FPS 30+
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Protege contra los rayos UVA
                y UVB que causan cáncer de piel y envejecimiento prematuro. Es el
                producto más importante del cuidado de la piel.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo elegirlo:</strong> FPS 30 o superior, protección
                de amplio espectro (UVA/UVB), fórmula no comedogénica para piel
                grasa, textura ligera para uso diario.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €15-50
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Exfoliante químico
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Elimina células muertas,
                desbloquea poros y mejora la textura. Los ácidos (glicólico,
                salicílico) son más suaves que los scrubs físicos.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo elegirlo:</strong> Ácido salicílico para piel grasa
                y acné, ácido glicólico para textura y brillo. Comienza con
                concentraciones bajas (2-5%).
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €15-40
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Errores comunes */}
        <section id="errores-comunes" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Errores comunes que debes evitar
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="space-y-4">
            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Usar jabón de barra en el rostro
              </p>
              <p className="text-gray-700">
                Solución: Los jabones de barra tienen pH alto y pueden resecar
                demasiado la piel. Usa limpiadores faciales específicos con pH
                balanceado.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Saltarse el protector solar
              </p>
              <p className="text-gray-700">
                Solución: El protector solar es esencial todos los días, incluso
                en días nublados o en interiores. Es la mejor inversión para
                prevenir el envejecimiento y el cáncer de piel.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Exfoliar demasiado
              </p>
              <p className="text-gray-700">
                Solución: La exfoliación excesiva puede dañar la barrera de la
                piel. Limítate a 1-2 veces por semana y observa cómo reacciona
                tu piel.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: No hidratar porque tienes piel grasa
              </p>
              <p className="text-gray-700">
                Solución: Incluso la piel grasa necesita hidratación. Usa
                productos ligeros, oil-free o gel que no obstruyan los poros.
                La deshidratación puede hacer que la piel produzca más sebo.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Usar productos de mujeres
              </p>
              <p className="text-gray-700">
                Solución: Aunque los ingredientes activos son similares, los
                productos para hombres suelen tener fórmulas adaptadas a la piel
                más grasa y gruesa. Sin embargo, si un producto funciona para
                ti, no hay problema en usarlo.
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Cuándo consultar a un dermatólogo */}
        <section id="cuando-consultar" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cuándo consultar a un dermatólogo
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 md:p-8 rounded-r-lg">
            <p className="text-gray-800 text-lg leading-relaxed mb-4">
              Debes consultar con un dermatólogo si experimentas:
            </p>
            <ul className="space-y-2 text-gray-700 mb-4">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>Acné persistente o severo que no mejora con productos de venta libre</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>Lunares nuevos, que cambian de tamaño, forma o color</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>Manchas o lesiones en la piel que no sanan</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>Irritación severa o reacciones alérgicas a productos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>Signos de envejecimiento prematuro que quieres tratar</span>
              </li>
            </ul>
            <p className="text-gray-800 text-lg leading-relaxed">
              Un dermatólogo puede diagnosticar problemas específicos, recomendar
              tratamientos personalizados y ayudarte a crear una rutina adaptada
              a tus necesidades.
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
                ¿Realmente necesito una rutina de cuidado de la piel?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Sí, incluso una rutina básica de 3 pasos (limpiar, hidratar,
                proteger del sol) puede hacer una gran diferencia. La piel es el
                órgano más grande del cuerpo y requiere cuidado regular para
                mantenerse saludable. Una rutina simple de 5 minutos por la
                mañana y noche es suficiente para la mayoría de los hombres.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Puedo usar productos de mujeres?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Técnicamente sí, ya que los ingredientes activos son similares.
                Sin embargo, los productos para hombres suelen estar formulados
                para piel más grasa y gruesa, y pueden tener texturas más ligeras
                y fragancias más masculinas. Si un producto de mujeres funciona
                para ti, no hay problema en usarlo.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Cuánto tiempo tarda en verse resultados?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Los resultados inmediatos incluyen piel más limpia y suave. Para
                mejoras más significativas (reducción de acné, mejor textura,
                menos manchas), generalmente se necesitan 4-8 semanas de uso
                consistente. El protector solar previene daños futuros, pero los
                beneficios anti-envejecimiento se ven a largo plazo.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Necesito productos caros para ver resultados?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                No necesariamente. Los ingredientes activos son lo más importante,
                no el precio. Muchos productos de farmacia o marcas accesibles
                funcionan muy bien. Lo más importante es usar productos
                consistentemente y elegir los adecuados para tu tipo de piel.
                Invierte especialmente en un buen protector solar.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Qué pasa si tengo acné?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                El acné requiere una rutina específica. Usa limpiadores con ácido
                salicílico o peróxido de benzoilo, hidratantes oil-free, y
                protector solar no comedogénico. Evita exfoliar demasiado y no
                toques o revientes los granos. Si el acné es persistente o severo,
                consulta con un dermatólogo para tratamientos más fuertes como
                retinoides tópicos o medicamentos orales.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Debo usar diferentes productos para día y noche?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                No es estrictamente necesario, pero puede ser beneficioso. Por la
                mañana, enfócate en protección (protector solar). Por la noche,
                puedes usar productos más activos como retinol o exfoliantes que
                pueden hacer la piel más sensible al sol. La rutina básica (limpiar
                + hidratar) puede ser la misma, solo agrega protector solar por la
                mañana.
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

            <Link
              href="/habitos/hiperhidrosis"
              className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Hiperhidrosis: qué hacer si sudas excesivamente
              </h3>
              <p className="text-gray-600">
                Guía completa sobre hiperhidrosis, sus causas y tratamientos
                disponibles.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}

