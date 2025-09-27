import { redesSociaisData } from "@/data/redes-sociais";
import { Sparkles } from "lucide-react";
import { BsInstagram } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa6";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-8 w-8 text-rose-500" />
              <h3 className="text-2xl font-bold">Cileide Semijoias</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Semijoias de alta qualidade que realçam sua beleza natural.
              Elegância e sofisticação ao seu alcance.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Links Rápidos</h4>
            <div className="space-y-2">
              <a
                href="#inicio"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Início
              </a>
              <a
                href="#produtos"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Produtos
              </a>
              <a
                href="#sobre"
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Sobre
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Conecte-se</h4>
            <div className="space-y-4">
              <a
                href={redesSociaisData.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-green-400 transition-colors"
              >
                <FaWhatsapp className="h-5 w-5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={redesSociaisData.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-pink-400 transition-colors"
              >
                <BsInstagram className="h-5 w-5" />
                <span>@cm_variedadesz</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Cileide Semijoias. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
