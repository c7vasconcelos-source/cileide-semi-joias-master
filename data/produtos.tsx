// Repositório de dados dos produtos

export interface ProdutosProps {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  isNew: boolean;
  rating: number;
}

export const productsData = {
  featured: [
    {
      id: 1,
      name: "Conjunto Dourado Cileide Premium",
      price: 189.9,
      originalPrice: 249.9,
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
      category: "Conjuntos",
      isNew: true,
      rating: 5,
    },
    {
      id: 2,
      name: "Brincos Pérola Clássica",
      price: 89.9,
      originalPrice: 129.9,
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      category: "Brincos",
      isNew: false,
      rating: 5,
    },
    {
      id: 3,
      name: "Anel Solitário Elegance",
      price: 129.9,
      originalPrice: 189.9,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
      category: "Anéis",
      isNew: true,
      rating: 5,
    },
    {
      id: 4,
      name: "Colar Corrente Veneziana",
      price: 159.9,
      originalPrice: 219.9,
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      category: "Colares",
      isNew: false,
      rating: 4,
    },
  ],
  all: [
    {
      id: 5,
      name: "Brincos Argola Dourada",
      price: 69.9,
      originalPrice: 99.9,
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      category: "Brincos",
      isNew: false,
      rating: 4,
    },
    {
      id: 6,
      name: "Colar Coração Delicado",
      price: 119.9,
      originalPrice: 159.9,
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      category: "Colares",
      isNew: true,
      rating: 5,
    },
    {
      id: 7,
      name: "Anel Flores Prateado",
      price: 79.9,
      originalPrice: 109.9,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
      category: "Anéis",
      isNew: false,
      rating: 4,
    },
    {
      id: 8,
      name: "Pulseira Tennis Dourada",
      price: 149.9,
      originalPrice: 199.9,
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
      category: "Pulseiras",
      isNew: true,
      rating: 5,
    },
    {
      id: 9,
      name: "Tornozeleira Estrelas",
      price: 59.9,
      originalPrice: 89.9,
      image:
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop",
      category: "Tornozeleiras",
      isNew: false,
      rating: 4,
    },
    {
      id: 10,
      name: "Conjunto Romantic Rose",
      price: 199.9,
      originalPrice: 279.9,
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
      category: "Conjuntos",
      isNew: true,
      rating: 5,
    },
    {
      id: 11,
      name: "Brincos Gota Cristal",
      price: 94.9,
      originalPrice: 134.9,
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      category: "Brincos",
      isNew: false,
      rating: 4,
    },
    {
      id: 12,
      name: "Colar Infinity Prateado",
      price: 109.9,
      originalPrice: 149.9,
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      category: "Colares",
      isNew: true,
      rating: 5,
    },
    {
      id: 13,
      name: "Anel Duplo Minimalista",
      price: 64.9,
      originalPrice: 94.9,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
      category: "Anéis",
      isNew: false,
      rating: 4,
    },
    {
      id: 14,
      name: "Pulseira Charms Dourada",
      price: 134.9,
      originalPrice: 184.9,
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
      category: "Pulseiras",
      isNew: true,
      rating: 5,
    },
    {
      id: 15,
      name: "Tornozeleira Corrente Fina",
      price: 49.9,
      originalPrice: 79.9,
      image:
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop",
      category: "Tornozeleiras",
      isNew: false,
      rating: 3,
    },
    {
      id: 16,
      name: "Conjunto Elegance Pearl",
      price: 219.9,
      originalPrice: 299.9,
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
      category: "Conjuntos",
      isNew: true,
      rating: 5,
    },
    {
      id: 17,
      name: "Brincos Botão Vintage",
      price: 54.9,
      originalPrice: 84.9,
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      category: "Brincos",
      isNew: false,
      rating: 4,
    },
    {
      id: 18,
      name: "Colar Camadas Moderno",
      price: 139.9,
      originalPrice: 189.9,
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      category: "Colares",
      isNew: true,
      rating: 5,
    },
    {
      id: 19,
      name: "Anel Pedra Natural",
      price: 89.9,
      originalPrice: 129.9,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
      category: "Anéis",
      isNew: false,
      rating: 4,
    },
    {
      id: 20,
      name: "Pulseira Corrente Grossa",
      price: 119.9,
      originalPrice: 169.9,
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
      category: "Pulseiras",
      isNew: true,
      rating: 4,
    },
    {
      id: 21,
      name: "Tornozeleira Pingentes",
      price: 74.9,
      originalPrice: 104.9,
      image:
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop",
      category: "Tornozeleiras",
      isNew: false,
      rating: 4,
    },
    {
      id: 22,
      name: "Conjunto Royal Gold",
      price: 249.9,
      originalPrice: 329.9,
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
      category: "Conjuntos",
      isNew: true,
      rating: 5,
    },
    {
      id: 23,
      name: "Brincos Leque Oriental",
      price: 84.9,
      originalPrice: 119.9,
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
      category: "Brincos",
      isNew: false,
      rating: 4,
    },
    {
      id: 24,
      name: "Colar Lua Crescente",
      price: 99.9,
      originalPrice: 139.9,
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
      category: "Colares",
      isNew: true,
      rating: 5,
    },
  ],
  categories: [
    {
      name: "Colares",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&h=300&fit=crop",
      count: 45,
    },
    {
      name: "Brincos",
      image:
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop",
      count: 38,
    },
    {
      name: "Anéis",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=300&fit=crop",
      count: 52,
    },
    {
      name: "Conjuntos",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop",
      count: 23,
    },
    {
      name: "Pulseiras",
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&h=300&fit=crop",
      count: 31,
    },
    {
      name: "Tornozeleiras",
      image:
        "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=300&h=300&fit=crop",
      count: 18,
    },
  ],
};
