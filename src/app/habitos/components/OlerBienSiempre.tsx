"use client";

import Link from "next/link";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

export default function OlerBienSiempre() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDownload = async () => {
    if (!email) {
      setIsModalOpen(true);
      return;
    }

    setIsSubmitting(true);
    // Aquí iría la lógica para enviar el email
    // Descargar el PDF real desde public/Checklist.pdf
    try {
      const link = document.createElement("a");
      link.href = "/Checklist.pdf";
      link.download = "checklist-rutina-oler-bien.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsSubmitting(false);
      setIsModalOpen(false);
      setEmail("");
    } catch (error) {
      console.error("Error al descargar el PDF:", error);
      setIsSubmitting(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Aquí iría la lógica para guardar el email
      await handleDownload();
    }
  };

  return (
    <article className="min-h-screen">
      {/* Hero Section con H1, Intro y CTA */}
      <header className="bg-linear-to-b from-gray-900 to-gray-800 text-white py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-center mb-6">
            Cómo oler bien todo el día: guía práctica + checklist descargable
          </h1>

          <div className="flex flex-col md:flex-row gap-8 items-center mt-10">
            <div className="flex-1">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                ¿Cansado de que tu aroma desaparezca a mitad del día? Aquí
                tienes una guía práctica con 10 hábitos reales, explicaciones
                científicas sencillas y productos que funcionan. Descarga el
                Checklist &quot;Rutina 10 pasos para oler bien todo el día&quot;
                y prueba la rutina por 7 días.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                onClick={() => setIsModalOpen(true)}
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-6 rounded-xl font-semibold"
              >
                Descargar checklist GRATIS →
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Modal de captura de email */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Descarga tu checklist gratuito"
      >
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Tu email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              placeholder="tu@email.com"
            />
            <p className="mt-2 text-sm text-gray-500">
              Te enviaremos el checklist y consejos exclusivos. Sin spam.
            </p>
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gray-900 text-white hover:bg-gray-800"
            size="lg"
          >
            {isSubmitting ? "Descargando..." : "Descargar PDF gratis"}
          </Button>
        </form>
      </Modal>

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
                  Dúchate correctamente prestando atención a zonas clave
                  (axilas, ingles, pies)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Hidrata tu piel después de la ducha para mantener el pH
                  equilibrado
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Usa desodorante/antitranspirante correctamente (aplicación
                  nocturna para mayor efectividad)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Aplica perfume en puntos de pulso (muñecas, cuello, pecho) sin
                  frotar
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Mantén ropa limpia y cambia camisetas después de cada uso si
                  sudaste
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* H2 - ¿Por qué tu perfume no dura? */}
        <section id="por-que-no-dura" className="space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué tu perfume no dura?
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-lg leading-relaxed">
              Si tu perfume desaparece a las pocas horas, no es solo por la
              calidad del producto. Hay tres factores principales que determinan
              cuánto dura una fragancia en tu piel: las bacterias y el sudor, el
              pH de tu piel, y cómo aplicas el perfume.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Bacterias y sudor
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Las bacterias que viven en tu piel descomponen el sudor y crean
                compuestos malolientes que pueden neutralizar o alterar el aroma
                del perfume. Una piel limpia y bien cuidada mantiene menos
                bacterias, permitiendo que el perfume dure más tiempo.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                pH de la piel
              </h3>
              <p className="text-gray-700 leading-relaxed">
                El pH de tu piel afecta cómo se fijan las moléculas del perfume.
                Una piel con pH equilibrado (alrededor de 5.5) ayuda a que el
                perfume se adhiera mejor. Productos agresivos o duchas muy
                calientes pueden alterar este equilibrio.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Aplicación del perfume (puntos calientes)
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Aplicar perfume en los puntos de pulso (muñecas, cuello, detrás
                de las orejas, pecho) donde la temperatura corporal es más alta
                ayuda a que la fragancia se active y se disperse mejor. Frotar
                después de aplicar rompe las moléculas y reduce la duración.
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Rutina diaria: 10 hábitos */}
        <section id="rutina-diaria" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Rutina diaria: 10 hábitos para oler bien todo el día
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="space-y-8">
            {/* Hábito 1 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Higiene matutina: ducha + zonas clave
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Comienza el día con una ducha completa usando agua tibia (no
                    muy caliente). Presta especial atención a las zonas donde se
                    acumula más sudor y bacterias: axilas, ingles, pies, cuello
                    y detrás de las orejas. Usa un jabón neutro o con pH
                    balanceado y asegúrate de secarte completamente,
                    especialmente entre los dedos y pliegues.
                  </p>
                </div>
              </div>
            </div>

            {/* Hábito 2 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Elige jabones/limpiezas adecuados (pH, sin fragancias
                    agresivas)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Evita jabones con fragancias muy fuertes o con pH muy alto
                    que pueden alterar el equilibrio natural de tu piel. Busca
                    productos con pH entre 5 y 6, que es el rango ideal para la
                    piel. Los jabones neutros o específicos para piel sensible
                    suelen ser mejores opciones.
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Hidratar la piel post-ducha (por qué ayuda a fijar perfume)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Aplicar una crema hidratante sin fragancia inmediatamente
                    después de la ducha, cuando la piel aún está ligeramente
                    húmeda, ayuda a mantener el pH equilibrado y crea una base
                    que permite que el perfume se fije mejor. Una piel hidratada
                    retiene mejor las moléculas de la fragancia.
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Usa desodorantes/antitranspirantes correctamente
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Si sudas mucho, usa un antitranspirante aplicándolo por la
                    noche en axilas completamente secas para mayor efectividad.
                    Si sudas poco, un desodorante puede ser suficiente. Evita
                    aplicar perfume directamente sobre el desodorante, ya que
                    pueden reaccionar y crear olores desagradables.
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Capa base: aceites y boosters naturales (ejemplos)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Algunas personas usan aceites naturales como el aceite de
                    coco o de jojoba como base antes del perfume. Estos aceites
                    ayudan a fijar la fragancia y pueden hacer que dure más
                    tiempo. También existen productos específicos llamados
                    &quot;boosters&quot; o &quot;fijadores&quot; que extienden
                    la duración del perfume.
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
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Ropa limpia y tejidos antiolor (consejos de lavado)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Cambia tu ropa interior y camisetas diariamente. Prefiere
                    materiales que respiran como algodón, lino o bambú. Lava la
                    ropa con detergente de calidad, no sobrecargues la lavadora,
                    y seca completamente antes de guardar. Considera usar
                    vinagre blanco en lugar de suavizante para eliminar olores
                    mejor.
                  </p>
                </div>
              </div>
            </div>

            {/* Hábito 7 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  7
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Alimentación que ayuda y que empeora (lista corta)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    <strong>Ayuda:</strong> Frutas y verduras frescas, hierbas
                    como perejil y menta, agua abundante, té verde.{" "}
                    <strong>Empeora:</strong> Carne roja en exceso, ajo y
                    cebolla, alcohol, alimentos procesados, lácteos en exceso.
                    No necesitas eliminarlos completamente, solo sé consciente
                    de su efecto antes de situaciones importantes.
                  </p>
                </div>
              </div>
            </div>

            {/* Hábito 8 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  8
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Técnicas para aplicar perfume para máxima duración
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Aplica el perfume en puntos de pulso: muñecas, cuello,
                    detrás de las orejas, pecho. No frotes después de aplicar,
                    deja que se seque naturalmente. Usa 2-3 sprays como máximo.
                    Aplica sobre piel limpia y ligeramente hidratada, nunca
                    sobre ropa sudada o sucia.
                  </p>
                </div>
              </div>
            </div>

            {/* Hábito 9 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  9
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Reaplicación inteligente (spray en ropa/paquetes de viaje)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Si necesitas reaplicar durante el día, hazlo de forma
                    inteligente. Un pequeño spray en la ropa (no directamente
                    sobre la piel sudada) puede ayudar. Lleva un perfume de
                    viaje pequeño o un roll-on para emergencias. Evita reaplicar
                    sobre piel que ya tiene perfume, ya que puede crear una
                    mezcla desagradable.
                  </p>
                </div>
              </div>
            </div>

            {/* Hábito 10 */}
            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  10
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Mini-rutina de emergencia (toallitas, powder, roll-on)
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-4">
                    Si te encuentras en una situación donde necesitas
                    refrescarte rápidamente, ten a mano: toallitas húmedas sin
                    alcohol para limpiar zonas clave, talco o polvo para pies si
                    sudas mucho, y un roll-on de perfume pequeño. Esta
                    mini-rutina puede salvarte en situaciones imprevistas.
                  </p>
                </div>
              </div>
            </div>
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
                Jabón neutro pH balanceado
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Mantiene el pH natural de la
                piel, evitando que se altere el equilibrio bacteriano.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo usarlo:</strong> Úsalo en la ducha diaria,
                prestando atención a zonas clave.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €5-15
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Antitranspirante clínico
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Contiene mayor concentración
                de ingredientes activos que reducen la producción de sudor.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo usarlo:</strong> Aplica por la noche en axilas
                completamente secas para máxima efectividad.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €8-20
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Crema hidratante sin fragancia
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Mantiene el pH equilibrado y
                crea una base que ayuda a fijar el perfume.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo usarlo:</strong> Aplica inmediatamente después de
                la ducha sobre piel ligeramente húmeda.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €10-25
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Perfumes de larga duración (EDP)
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Los Eau de Parfum (EDP)
                tienen mayor concentración de esencias que los Eau de Toilette,
                por lo que duran más tiempo.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo usarlo:</strong> Aplica en puntos de pulso, 2-3
                sprays máximo, sin frotar.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €30-100+
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Aceite de coco o jojoba
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Crea una capa base que ayuda
                a fijar el perfume y puede extender su duración.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo usarlo:</strong> Aplica una pequeña cantidad en
                puntos de pulso antes del perfume.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €5-15
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Toallitas refrescantes sin alcohol
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Por qué funciona:</strong> Permiten limpiar zonas clave
                durante el día sin resecar la piel.
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Cómo usarlo:</strong> Úsalas en emergencias para
                refrescar axilas, cuello o pies.
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Precio aproximado:</strong> €3-8
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Errores comunes */}
        <section id="errores-comunes" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Errores comunes que hacen que huela mal
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="space-y-4">
            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Usar perfume para encubrir mal olor
              </p>
              <p className="text-gray-700">
                Solución: Elimina el problema desde la raíz con higiene adecuada
                antes de aplicar perfume.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: No secarse completamente después de la ducha
              </p>
              <p className="text-gray-700">
                Solución: Seca completamente, especialmente entre dedos y
                pliegues, para evitar crecimiento de bacterias.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Reutilizar ropa sin lavar
              </p>
              <p className="text-gray-700">
                Solución: Cambia ropa interior y camisetas diariamente,
                especialmente si sudaste.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Frotar el perfume después de aplicarlo
              </p>
              <p className="text-gray-700">
                Solución: Aplica y deja que se seque naturalmente. Frotar rompe
                las moléculas del perfume.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Usar jabones con pH muy alto o fragancias agresivas
              </p>
              <p className="text-gray-700">
                Solución: Elige jabones neutros o con pH balanceado (5-6) para
                mantener el equilibrio de la piel.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <p className="font-bold text-red-900 mb-2">
                Error: Aplicar perfume sobre piel sucia o sudada
              </p>
              <p className="text-gray-700">
                Solución: Siempre aplica perfume sobre piel limpia y seca,
                preferiblemente después de la ducha.
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Qué hacer si sudas excesivamente */}
        <section id="sudor-excesivo" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Qué hacer si sudas excesivamente
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 md:p-8 rounded-r-lg">
            <p className="text-gray-800 text-lg leading-relaxed mb-4">
              Si sudas excesivamente, además de seguir los hábitos anteriores,
              considera:
            </p>
            <ul className="space-y-2 text-gray-700 mb-4">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Usar antitranspirantes clínicos con mayor concentración de
                  ingredientes activos
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Ropa de materiales técnicos que absorben y evaporan el sudor
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>Cambiar la camiseta a mitad del día si es necesario</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold mt-1">•</span>
                <span>
                  Consultar con un dermatólogo si el sudor excesivo afecta tu
                  vida diaria (puede ser hiperhidrosis)
                </span>
              </li>
            </ul>
            <p className="text-gray-800 text-lg leading-relaxed">
              <Link
                href="/habitos/hiperhidrosis"
                className="text-blue-600 hover:underline font-semibold"
              >
                Lee más sobre hiperhidrosis y sus tratamientos →
              </Link>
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
                ¿Por qué dejo de oler bien a las pocas horas?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Generalmente se debe a una combinación de factores: bacterias en
                la piel que descomponen el sudor, pH de la piel desequilibrado,
                o aplicación incorrecta del perfume. Siguiendo los hábitos de
                esta guía, especialmente la higiene adecuada y la hidratación
                post-ducha, puedes extender significativamente la duración del
                aroma.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Puedo oler bien sin perfume?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Sí, absolutamente. Si sigues una rutina de higiene adecuada,
                mantienes tu piel hidratada, usas desodorante correctamente y
                cuidas tu alimentación, puedes tener un olor corporal limpio y
                agradable sin necesidad de perfume. El perfume debe ser el toque
                final, no la solución principal.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Los alimentos afectan mi olor corporal?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Sí, los alimentos que consumes se eliminan parcialmente a través
                del sudor. Alimentos como ajo, cebolla, alcohol y carne roja en
                exceso pueden crear compuestos que producen olores más fuertes.
                Por otro lado, frutas, verduras frescas y agua abundante pueden
                ayudar a mantener un olor más limpio.
              </p>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-900 p-6 md:p-8 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Qué jabones debo evitar?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Evita jabones con pH muy alto (superior a 7), con fragancias muy
                agresivas, o que resequen demasiado la piel. Estos pueden
                alterar el equilibrio natural de tu piel y crear un ambiente
                propicio para el crecimiento de bacterias. Prefiere jabones
                neutros o con pH balanceado (5-6).
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Testimonios */}
        <section id="testimonios" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Testimonios
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
                  JM
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Juan M.</p>
                  <p className="text-sm text-gray-600">Madrid</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                &quot;Seguí la rutina durante una semana y noté la diferencia
                inmediatamente. Ya no necesito reaplicar perfume a mitad del
                día.&quot;
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
                  CR
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Carlos R.</p>
                  <p className="text-sm text-gray-600">Barcelona</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                &quot;El hábito de hidratar después de la ducha cambió todo. Mi
                perfume ahora dura todo el día sin problemas.&quot;
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
                  AL
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Alejandro L.</p>
                  <p className="text-sm text-gray-600">Valencia</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                &quot;Pensaba que el problema era el perfume, pero era mi rutina
                de higiene. Ahora huelo bien incluso sin perfume.&quot;
              </p>
            </div>
          </div>
        </section>

        {/* H2 - Checklist gratuito */}
        <section id="checklist-gratuito" className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Checklist gratuito
            </h2>
            <div className="w-20 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="bg-linear-to-br from-blue-50 to-indigo-50 border-2 border-blue-300 p-8 md:p-10 rounded-2xl">
            <p className="text-lg text-gray-800 mb-6 text-center">
              Descarga el checklist completo &quot;Rutina 10 pasos para oler
              bien todo el día&quot; y prueba la rutina por 7 días.
            </p>

            <div className="bg-white p-6 rounded-lg mb-6">
              <p className="font-semibold text-gray-900 mb-4">
                El checklist incluye:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Lista completa de los 10 hábitos diarios</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Guía de productos recomendados con enlaces</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Tabla de seguimiento para 7 días</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Consejos de aplicación de perfume</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Mini-rutina de emergencia</span>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <Button
                onClick={() => setIsModalOpen(true)}
                size="lg"
                className="bg-gray-900 text-white hover:bg-gray-800 text-lg px-8 py-6 rounded-xl font-semibold"
              >
                Descargar checklist GRATIS
              </Button>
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

            <Link
              href="/habitos/cuidado-piel-hombre"
              className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Cuidado de la piel para hombres: guía básica
              </h3>
              <p className="text-gray-600">
                Aprende los fundamentos del cuidado de la piel y cómo mantenerla
                saludable.
              </p>
            </Link>
          </div>
        </section>

        {/* Footer CTA */}
        <section
          id="footer-cta"
          className="bg-gray-900 text-white p-8 md:p-12 rounded-2xl text-center space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            ¿Quieres que cree una rutina personalizada?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Agenda una consultoría personalizada y crea una rutina adaptada a tu
            tipo de piel, estilo de vida y necesidades específicas.
          </p>
          <Button
            size="lg"
            className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-6 rounded-xl font-semibold"
          >
            Agenda una consultoría
          </Button>
        </section>
      </div>
    </article>
  );
}
