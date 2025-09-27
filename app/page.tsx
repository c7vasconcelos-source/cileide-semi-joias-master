import { Benefits } from "@/components/Beneficios";
import { Categorias } from "@/components/Categorias";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { ProdutosDestacados } from "@/components/ProdutosDestacados";
import { ProdutosTodos } from "@/components/ProdutosTodos";
import { Sobre } from "@/components/Sobre";

export default function Home() {
  return (
    <div>
      <Menu />
      <Hero />
      <Benefits />
      <Categorias />
      <ProdutosDestacados />
      <ProdutosTodos />
      <Sobre />
      <CTA />
      <Footer />
    </div>
  );
}
