import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full py-20 h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Text */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Hábitos para hombres modernos
          </h1>

          <p className="mt-4 text-lg text-gray-600 max-w-xl">
            Estilo, cuidado personal y bienestar sin complicaciones. Guías
            claras, basadas en ciencia y fáciles de aplicar.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              href="/habitos"
              className="px-8 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-black transition"
            >
              Ver hábitos esenciales
            </Link>

            <Link
              href="#sobre"
              className="px-8 py-3 border border-gray-400 rounded-xl font-semibold text-gray-700 hover:bg-gray-200 transition"
            >
              Aprender más
            </Link>
          </div>
        </div>

        {/* Right Image / Illustration */}
        <div className="flex-1 flex justify-center">
          <div className="w-64 h-64 bg-gray-300 rounded-3xl shadow-inner" />

          {/* 
            Reemplaza esto por una <Image /> de Next.js, ej:
            <Image
              src="/hero-img.png"
              alt="Hombre moderno estilo minimalista"
              width={350}
              height={350}
              className="rounded-2xl shadow-lg"
            />
          */}
        </div>
      </div>
    </section>
  );
}
