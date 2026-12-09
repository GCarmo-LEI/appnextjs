'use client'

import { useEffect, useState } from 'react'
import useSWR from 'swr'
import { API_URL, fetcher } from '@/lib/api'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import { Product, BuyResponse } from '@/models/interfaces'

export default function ProdutosPage() {
  //
  // A. Gestão de Estados
  //
  const [search, setSearch] = useState('')
  const [ordenacao, setOrdenacao] = useState('')
  const [filteredData, setFilteredData] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])
  const [estudante, setEstudante] = useState(false)
  const [cupao, setCupao] = useState('')
  const [nome, setNome] = useState('') 
  const [resposta, setResposta] = useState<BuyResponse | null>(null)
  const [erroCompra, setErroCompra] = useState('')

  //
  // B. Fetch de Dados
  //
  const { data: products, error, isLoading } = useSWR<Product[], Error>(
    `${API_URL}/products`,
    fetcher
  )

  //
  // C. Processamento de Dados
  //
  const total = cart.reduce((soma, p) => soma + Number(p.price), 0)

  //
  // D. Funções utilitárias
  //
  function guardarCart(novoCart: Product[]) {
    setCart(novoCart)
    localStorage.setItem('cart', JSON.stringify(novoCart))
  }

  //
  // E. Handlers
  //
  function adicionarAoCart(produto: Product) {
    guardarCart([...cart, produto])
  }

  function removerDoCart(index: number) {
    guardarCart(cart.filter((_, i) => i !== index))
  }

  async function comprar() {
    setErroCompra('')
    setResposta(null)

    try {
      const res = await fetch(`${API_URL}/buy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: cart.map((p) => p.id),
          name: nome,
          student: estudante,
          coupon: cupao,
        }),
      })

      const dados = await res.json()

    if (!res.ok || dados.error) {
         throw new Error(dados.error || res.statusText)
    }

      setResposta(dados)
      guardarCart([])
    } catch (e) {
      setErroCompra(e instanceof Error ? e.message : 'Erro ao comprar')
    }
  }

  //
  // F. Efeitos
  //

  // carregar o carrinho guardado (o localStorage só existe no browser)
  useEffect(() => {
    const guardado = localStorage.getItem('cart')
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (guardado) setCart(JSON.parse(guardado))
  }, [])

  // pesquisa + ordenação
  useEffect(() => {
    if (!products) return

    const resultado = products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )

    if (ordenacao === 'nome-asc') resultado.sort((a, b) => a.title.localeCompare(b.title))
    if (ordenacao === 'nome-desc') resultado.sort((a, b) => b.title.localeCompare(a.title))
    if (ordenacao === 'preco-asc') resultado.sort((a, b) => Number(a.price) - Number(b.price))
    if (ordenacao === 'preco-desc') resultado.sort((a, b) => Number(b.price) - Number(a.price))

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredData(resultado)
  }, [products, search, ordenacao])

  //
  // G. Renderização
  //
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (error) {
    return <p className="text-red-600">Erro ao carregar os produtos: {error.message}</p>
  }

  return (
    <div className="flex flex-col gap-6">
      <h2>DEISI Shop</h2>

      {/* Pesquisa e ordenação */}
      <section className="flex flex-wrap gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Pesquisar produtos..."
          className="border border-gray-400 rounded-lg px-3 py-2 flex-1 bg-white"
        />
        <select
          value={ordenacao}
          onChange={(e) => setOrdenacao(e.target.value)}
          className="border border-gray-400 rounded-lg px-3 py-2 bg-white"
        >
          <option value="">Ordenar por...</option>
          <option value="nome-asc">Nome (A-Z)</option>
          <option value="nome-desc">Nome (Z-A)</option>
          <option value="preco-asc">Preço (crescente)</option>
          <option value="preco-desc">Preço (decrescente)</option>
        </select>
      </section>

      {/* Produtos */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredData.map((produto) => (
          <ProdutoCard
            key={produto.id}
            produto={produto}
            onAdicionar={() => adicionarAoCart(produto)}
          />
        ))}
      </section>
      {filteredData.length === 0 && <p>Nenhum produto encontrado.</p>}

      {/* Carrinho */}
      <section className="bg-white/60 rounded-xl p-4">
        <h2>Carrinho</h2>

        {cart.length === 0 ? (
          <p>O carrinho está vazio.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            {cart.map((produto, i) => (
              <ProdutoCard
                key={i}
                produto={produto}
                onRemover={() => removerDoCart(i)}
              />
            ))}
          </div>
        )}

        <p className="text-lg font-bold">Total: {total.toFixed(2)} €</p>

        {/* Comprar */}
        <div className="flex flex-col gap-2 mt-3">
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome"
            className="border border-gray-400 rounded-lg px-3 py-2 bg-white"
          />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={estudante}
              onChange={(e) => setEstudante(e.target.checked)}
            />
            Estudante DEISI
          </label>
          <input
            type="text"
            value={cupao}
            onChange={(e) => setCupao(e.target.value)}
            placeholder="Cupão de desconto"
            className="border border-gray-400 rounded-lg px-3 py-2 bg-white"
          />
          <button
            onClick={comprar}
            disabled={cart.length === 0}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-40"
          >
            Comprar
          </button>
        </div>

        {erroCompra && <p className="text-red-600">Erro: {erroCompra}</p>}

        {resposta && (
        <div className="bg-green-100 rounded-lg p-3 mt-3">
            <h3 className="font-bold">Compra efetuada!</h3>
            <p>{resposta.message}</p>
            <p><strong>Total pago:</strong> {Number(resposta.totalCost).toFixed(2)} €</p>
            <p><strong>Referência:</strong> {resposta.reference}</p>
        </div>
        )}
      </section>
    </div>
  )
}