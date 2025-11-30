import CTA from "./components/CTA";
import Hero from "./components/Hero";
import Secciones from "./components/Secciones";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <Hero />
      <Secciones />
      <CTA />
    </div>
  );
}
