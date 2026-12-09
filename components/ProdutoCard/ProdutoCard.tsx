import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/models/interfaces'
import { API_URL } from '@/lib/api'

interface ProdutoCardProps {
  produto: Product
  onAdicionar?: () => void
  onRemover?: () => void
}

export default function ProdutoCard({ produto, onAdicionar, onRemover }: ProdutoCardProps) {
  return (
    <article className="bg-white rounded-xl p-4 shadow flex flex-col items-center gap-2 text-center">
      <Image
        src={`${API_URL}${produto.image}`}
        alt={produto.title}
        width={120}
        height={120}
        className="object-contain h-32 w-auto"
      />
      <h3 className="font-bold">{produto.title}</h3>
      <p className="text-lg">{Number(produto.price).toFixed(2)} €</p>

      <div className="flex gap-2 mt-auto">
        <Link
          href={`/produtos/${produto.id}`}
          className="bg-gray-600 text-white px-3 py-1 rounded-lg hover:bg-gray-700"
        >
          +info
        </Link>
        {onAdicionar && (
          <button
            onClick={onAdicionar}
            className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700"
          >
            Adicionar
          </button>
        )}
        {onRemover && (
          <button
            onClick={onRemover}
            className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700"
          >
            Remover
          </button>
        )}
      </div>
    </article>
  )
}