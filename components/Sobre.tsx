import { redesSociaisData } from "@/data/redes-sociais";
import Image from "next/image";
import { BsInstagram } from "react-icons/bs";

export const Sobre = () => {
  return (
    <section
      id="sobre"
      className="py-20 bg-gradient-to-br from-rose-50 to-pink-100"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Sobre Nossa História
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Há mais de 5 anos trabalhando com semijoias de alta qualidade,
              especializamos na marca Cileide, reconhecida pela excelência e
              durabilidade de suas peças.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Nossa missão é democratizar o acesso a joias belas e de qualidade,
              oferecendo peças que realçam a beleza natural de cada mulher, sem
              comprometer o orçamento.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-white rounded-xl">
                <div className="text-2xl font-bold text-rose-500 mb-2">5+</div>
                <div className="text-gray-600">Anos de experiência</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl">
                <div className="text-2xl font-bold text-rose-500 mb-2">
                  100%
                </div>
                <div className="text-gray-600">Satisfação garantida</div>
              </div>
            </div>

            <div className="flex space-x-4">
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

          <Image
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop"
            alt="Sobre nós"
            width={600}
            height={600}
            className="rounded-3xl shadow-2xl w-full"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </section>
  );
};
