// Repositório de dados das redes sociais e contatos

export interface RedesSociaisProps {
  instagram: {
    url: string;
    username: string;
  };
  whatsapp: {
    number: string;
    formattedNumber: string;
    url: string;
  };
  telefone: {
    number: string;
    formattedNumber: string;
  };
}

export const redesSociaisData: RedesSociaisProps = {
  instagram: {
    url: "https://instagram.com/cm_variedadesz",
    username: "@cm_variedadesz",
  },
  whatsapp: {
    number: "5591987259641",
    formattedNumber: "(91) 98725-9641",
    url: "https://wa.me/5591987259641",
  },
  telefone: {
    number: "5591987259641",
    formattedNumber: "(91) 98725-9641",
  },
};

// Funções utilitárias para usar os dados
export const getWhatsAppUrl = (message?: string) => {
  const baseUrl = redesSociaisData.whatsapp.url;
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
  return baseUrl;
};

export const getInstagramUrl = () => redesSociaisData.instagram.url;

export const getFormattedPhone = () =>
  redesSociaisData.telefone.formattedNumber;
