import { Award, Clock, Shield } from "lucide-react";

export const Benefits = () => {
  const benefits = [
    {
      icon: <Shield className="h-8 w-8 text-rose-500" />,
      title: "Qualidade Garantida",
      description: "Banho de ouro 18k com durabilidade comprovada",
    },
    {
      icon: <Award className="h-8 w-8 text-rose-500" />,
      title: "Design Exclusivo",
      description: "Peças únicas seguindo as últimas tendências",
    },
    {
      icon: <Clock className="h-8 w-8 text-rose-500" />,
      title: "Entrega Rápida",
      description: "Envio em até 24h para todo o Brasil",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl border border-rose-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-center mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
