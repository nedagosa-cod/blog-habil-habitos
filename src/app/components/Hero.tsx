import { Atom, BadgeDollarSign, BookOpen } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full  h-dvh md:h-screen flex items-center justify-center ">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-12">
        {/* Left Text */}
        <div className="flex-1 text-center lg:text-left justify-center items-center  flex flex-col">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-r from-foreground to-foreground/70 text-center">
            Hábitos para hombres modernos
          </h1>

          <p className="mt-4 text-xl md:text-2xl text-gray-600 max-w-2xl text-center dark:text-gray-400">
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
              href={"/habitos"}
              className="px-8 py-3 border border-gray-400 rounded-xl font-semibold text-gray-700 hover:bg-gray-200 transition"
            >
              Aprender más
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-8 mt-8">
          <span className="text-gray-400 flex items-center gap-2">
            <Atom className="w-4 h-4 text-purple-500" />
            Blog de hábitos
          </span>
          <span className="text-gray-400 flex items-center gap-2">
            <BadgeDollarSign className="w-4 h-4 text-green-500" />
            Gratis
          </span>
          <span className="text-gray-400 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-500" />
            Artículos
          </span>
        </div>
      </div>
    </section>
  );
}
