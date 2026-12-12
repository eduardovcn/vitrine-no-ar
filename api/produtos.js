import { produtos } from '../dados/produtos.js';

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