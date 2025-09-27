"use client";

import { redesSociaisData } from "@/data/redes-sociais";
import { Menu as MenuIcon, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";

// Repositório de dados dos produtos

export const Menu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-lg fixed top-0 w-full z-50 border-b border-rose-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-8 w-8 text-rose-500" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
              Cileide Semijoias
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#inicio"
              className="text-gray-700 hover:text-rose-500 transition-colors font-medium"
            >
              Início
            </a>
            <a
              href="#produtos"
              className="text-gray-700 hover:text-rose-500 transition-colors font-medium"
            >
              Produtos
            </a>
            <a
              href="#sobre"
              className="text-gray-700 hover:text-rose-500 transition-colors font-medium"
            >
              Sobre
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <a
              href={redesSociaisData.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 transition-colors"
            >
              <FaWhatsapp className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-3">
              <a
                href="#inicio"
                className="text-gray-700 hover:text-rose-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </a>
              <a
                href="#produtos"
                className="text-gray-700 hover:text-rose-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Produtos
              </a>
              <a
                href="#sobre"
                className="text-gray-700 hover:text-rose-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
