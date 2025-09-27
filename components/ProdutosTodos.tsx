import { productsData } from "@/data/produtos";
import { ProdutosCards } from "./ProdutosCards";

export const ProdutosTodos = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4 text-black">
          Todos os Produtos
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Explore nossa coleção completa de semijoias com qualidade e preços
          especiais
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsData.all.map((product) => (
            <ProdutosCards key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
