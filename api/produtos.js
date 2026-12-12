

const produtos = [
  {
    id: 1,
    title: 'Bola de Futebol Americano Oficial',
    price: 189.9,
    image: 'https://placehold.co/300x300?text=Bola+Oficial'
  },
  {
    id: 2,
    title: 'Capacete Futebol Americano Pro',
    price: 899.9,
    image: 'https://placehold.co/300x300?text=Capacete+Pro'
  },
  {
    id: 3,
    title: 'Shoulder Pad (Ombreira)',
    price: 749.9,
    image: 'https://placehold.co/300x300?text=Shoulder+Pad'
  },
  {
    id: 4,
    title: 'Jersey Oficial de Jogo',
    price: 349.9,
    image: 'https://placehold.co/300x300?text=Jersey+Oficial'
  },
  {
    id: 5,
    title: 'Luvas de Receiver Grip',
    price: 159.9,
    image: 'https://placehold.co/300x300?text=Luvas+Receiver'
  },
  {
    id: 6,
    title: 'Chuteira com Travas Football',
    price: 429.9,
    image: 'https://placehold.co/300x300?text=Chuteira'
  }
];

export function GET(request) {
  const url = new URL(request.url);
  const id = url.searchParams.get('id');

  if (id !== null && id !== '') {
    const produto = produtos.find(function (item) {
      return item.id === Number(id);
    });

    if (!produto) {
      return Response.json(
        { erro: 'Produto não encontrado' },
        { status: 404 }
      );
    }

    return Response.json(produto);
  }

  return Response.json(produtos);
}