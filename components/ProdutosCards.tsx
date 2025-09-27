import { ProdutosProps } from "@/data/produtos";
import { getWhatsAppUrl } from "@/data/redes-sociais";
import { Heart, Star } from "lucide-react";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";

interface ProdutosCardsProps {
  readonly product: ProdutosProps;
}

export const ProdutosCards = ({ product }: ProdutosCardsProps) => {
  const discount: number = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={256}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
          priority={false}
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            NOVO
          </span>
        )}
        <span className="absolute top-4 right-4 bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold">
          -{discount}%
        </span>
        <button className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className="h-5 w-5 text-rose-500" />
        </button>
      </div>

      <div className="p-6">
        <div className="flex items-center mb-2">
          {Array.from({ length: 5 }, (_, i: number) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < product.rating
                  ? "text-yellow-400 fill-current"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-sm text-gray-600 ml-2">
            ({product.rating}.0)
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-rose-500 transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              R$ {product.price.toFixed(2).replace(".", ",")}
            </span>
            <span className="text-sm text-gray-500 line-through ml-2">
              R$ {product.originalPrice.toFixed(2).replace(".", ",")}
            </span>
          </div>
          <span className="text-sm bg-rose-100 text-rose-700 px-2 py-1 rounded-full">
            {product.category}
          </span>
        </div>

        <a
          href={getWhatsAppUrl(
            `Olá! Tenho interesse no produto: ${product.name}`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-gradient-to-r from-rose-500 to-pink-600 text-white py-3 px-4 rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
        >
          <FaWhatsapp className="h-4 w-4" />
          <span>Comprar no WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
