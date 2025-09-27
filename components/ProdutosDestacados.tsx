import { productsData } from "@/data/produtos";
import { ProdutosCards } from "./ProdutosCards";

export const ProdutosDestacados = () => {
  return (
    <section id="produtos" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-black">
          Produtos em Destaque
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsData.featured.map((product) => (
            <ProdutosCards key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
