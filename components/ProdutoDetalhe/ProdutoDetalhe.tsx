import Image from 'next/image'
import { Product } from '@/models/interfaces'
import { API_URL } from '@/lib/api'

interface ProdutoDetalheProps {
  produto: Product
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
  return (
    <article className="bg-white m-4 p-6 rounded-2xl shadow flex flex-col items-center gap-3 text-center">
      <Image
        src={`${API_URL}${produto.image}`}
        alt={produto.title}
        width={250}
        height={250}
        className="object-contain h-64 w-auto"
      />
      <h2>{produto.title}</h2>
      <p className="text-sm text-gray-600">Categoria: {produto.category}</p>
      <p>{produto.description}</p>
      <p className="text-xl font-bold">{Number(produto.price).toFixed(2)} €</p>
      <p className="text-yellow-600">
        ★ {produto.rating.rate} ({produto.rating.count} avaliações)
      </p>
    </article>
  )
}