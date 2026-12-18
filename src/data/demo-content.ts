export type GiftPreview = {
  name: string
  category: string
  price: string
  image: string
  imageAlt: string
}

export const demoContent = {
  couple: {
    name: 'Marina & Caio',
    initials: 'M + C',
    eventDate: '18 de abril de 2027',
    eventTime: '16h30',
    eventLocation: 'Espaço Jardim das Oliveiras',
    eventAddress: 'São Paulo, SP · endereço demonstrativo',
    story:
      'A gente se encontrou por acaso, ficou para o café e acabou fazendo planos para a vida inteira. Agora estamos preparando nosso cantinho com o mesmo carinho com que escolhemos um ao outro — e queremos celebrar esse começo perto de quem amamos.',
  },
  heroImage: {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85',
    alt: 'Casal celebrando ao ar livre em uma fotografia editorial',
  },
  storyImages: [
    {
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
      alt: 'Celebração de casamento com luzes quentes',
    },
    {
      src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85',
      alt: 'Noivos caminhando juntos em um jardim',
    },
    {
      src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=85',
      alt: 'Mesa posta para uma comemoração íntima',
    },
  ],
  gifts: [
    {
      name: 'Jogo de jantar artesanal',
      category: 'Para receber com carinho',
      price: 'R$ 289,90',
      image:
        'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Louças claras dispostas sobre uma mesa',
    },
    {
      name: 'Conjunto de panelas',
      category: 'Para os nossos domingos',
      price: 'R$ 459,00',
      image:
        'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Cozinha iluminada em tons naturais',
    },
    {
      name: 'Vaso de cerâmica',
      category: 'Um detalhe para o lar',
      price: 'R$ 139,90',
      image:
        'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Vaso decorativo em uma sala aconchegante',
    },
  ] satisfies GiftPreview[],
}
