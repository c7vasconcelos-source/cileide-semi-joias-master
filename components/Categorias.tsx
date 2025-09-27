import { productsData } from "@/data/produtos";
import Image from "next/image";

export const Categorias = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Nossas Categorias
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Encontre a peça perfeita para cada ocasião e estilo
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {productsData.categories.map((category, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <Image
                src={category.image}
                alt={category.name}
                width={400}
                height={192}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                <p className="text-sm opacity-90">{category.count} peças</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
