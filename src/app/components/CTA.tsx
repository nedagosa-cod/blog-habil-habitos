"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import Link from "next/link";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      // Aquí iría la llamada a la API
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setEmail("");
        setTimeout(() => {
          setIsSuccess(false);
          setIsModalOpen(false);
        }, 3000);
      } else {
        const data = await response.json();
        setError(data.error || "Error al suscribirse. Intenta de nuevo.");
      }
    } catch {
      setError("Error de conexión. Intenta de nuevo más tarde.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-gray-900 text-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Newsletter Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Únete a la newsletter
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Recibe guías exclusivas, consejos prácticos y las últimas
                actualizaciones sobre hábitos para hombres. Sin spam, solo
                contenido de valor.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
                  disabled={isSubmitting || isSuccess}
                />
                {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
                {isSuccess && (
                  <p className="mt-2 text-sm text-green-400">
                    ¡Gracias! Te has suscrito correctamente.
                  </p>
                )}
              </div>
              <Button
                type="submit"
                disabled={isSubmitting || isSuccess}
                size="lg"
                className="w-full bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-6 rounded-xl font-semibold"
              >
                {isSubmitting
                  ? "Suscribiendo..."
                  : isSuccess
                  ? "¡Suscrito!"
                  : "Suscribirme gratis"}
              </Button>
            </form>

            <p className="text-sm text-gray-400">
              Al suscribirte, aceptas recibir emails con contenido de valor.
              Puedes darte de baja en cualquier momento.
            </p>
          </div>

          {/* Other CTAs */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 md:p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-3">
                ¿Necesitas ayuda personalizada?
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Agenda una consultoría personalizada y crea una rutina adaptada
                a tu tipo de piel, estilo de vida y necesidades específicas.
              </p>
              <Button
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-6 py-3 rounded-xl font-semibold w-full md:w-auto"
                onClick={() => setIsModalOpen(true)}
              >
                Agenda una consultoría
              </Button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 md:p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-3">
                Descarga recursos gratuitos
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Accede a checklists, guías descargables y recursos exclusivos
                para mejorar tus hábitos día a día.
              </p>
              <Link
                href="/habitos/oler-bien-siempre#checklist-gratuito"
                className="inline-block px-6 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-gray-900 transition text-center w-full md:w-auto"
              >
                Ver recursos →
              </Link>
            </div>
          </div>
        </div>

        {/* Modal para consultoría */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Agenda una consultoría personalizada"
        >
          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed">
              Completa el formulario y nos pondremos en contacto contigo para
              agendar una sesión personalizada donde crearemos una rutina
              adaptada a tus necesidades específicas.
            </p>
            <form className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label
                  htmlFor="consult-email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="consult-email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  ¿Qué te gustaría mejorar?
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Cuéntanos sobre tus objetivos y necesidades..."
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gray-900 text-white hover:bg-gray-800"
                size="lg"
              >
                Enviar solicitud
              </Button>
            </form>
            <p className="text-sm text-gray-500 text-center">
              Te responderemos en un plazo de 24-48 horas.
            </p>
          </div>
        </Modal>
      </div>
    </section>
  );
}
