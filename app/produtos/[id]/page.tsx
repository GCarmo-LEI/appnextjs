'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import { Product } from '@/models/interfaces'
import { API_URL, fetcher } from '@/lib/api'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'

export default function ProdutoPage() {
  //
  // B. Fetch de Dados
  //
  const { id } = useParams<{ id: string }>()
  const { data: produto, error, isLoading } = useSWR<Product, Error>(
    `${API_URL}/products/${id}`,
    fetcher
  )

  //
  // G. Renderização
  //
  return (
    <div>
      <Link href="/produtos" className="text-blue-700 hover:underline">
        ← Voltar aos produtos
      </Link>

      {isLoading && <p>A carregar produto...</p>}
      {error && <p className="text-red-600">Erro ao carregar o produto: {error.message}</p>}
      {produto && <ProdutoDetalhe produto={produto} />}
    </div>
  )
}