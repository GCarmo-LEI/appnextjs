'use client'

import { useEffect, useState } from 'react'

export default function Contador() {
  //
  // A. Gestão de Estados
  //
  const [valor, setValor] = useState(0)
  const [historico, setHistorico] = useState<number[]>([])

  //
  // D. Funções utilitárias
  //
  function atualizar(novoValor: number) {
    const novoHistorico = [...historico, novoValor]
    setValor(novoValor)
    setHistorico(novoHistorico)
    localStorage.setItem('contador-valor', String(novoValor))
    localStorage.setItem('contador-historico', JSON.stringify(novoHistorico))
  }

  function cor() {
    if (valor <= 3) return 'text-red-600'
    if (valor <= 7) return 'text-yellow-500'
    return 'text-green-600'
  }

  //
  // E. Handlers
  //
  function incrementar() {
    if (valor < 10) atualizar(valor + 1)
  }

  function decrementar() {
    if (valor > 0) atualizar(valor - 1)
  }

  function reset() {
    atualizar(0)
  }

  //
  // F. Efeitos
  //
  useEffect(() => {
    const valorGuardado = localStorage.getItem('contador-valor')
    const historicoGuardado = localStorage.getItem('contador-historico')
    // o localStorage só existe no browser, por isso só pode ser lido depois de o componente montar
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (valorGuardado) setValor(Number(valorGuardado))
    if (historicoGuardado) setHistorico(JSON.parse(historicoGuardado))
  }, [])

  //
  // G. Renderização
  //
  return (
    <div className="flex flex-col items-center gap-4">
      <p className={`text-6xl font-bold ${cor()}`}>{valor}</p>

      <div className="flex gap-2">
        <button
          onClick={decrementar}
          disabled={valor === 0}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-40"
        >
          -1
        </button>
        <button
          onClick={reset}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
        >
          Reset
        </button>
        <button
          onClick={incrementar}
          disabled={valor === 10}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-40"
        >
          +1
        </button>
      </div>

      <div className="self-start">
        <h3 className="font-bold">Histórico</h3>
        <ul>
          {historico.map((v, i) => (
            <li key={i}>{v}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}