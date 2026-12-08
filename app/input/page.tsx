'use client'

import { useState } from 'react'
import tecnologias from '@/app/data/tecnologias.json'

interface Tarefa {
  id: number
  texto: string
}

export default function InputPage() {
  //
  // A. Gestão de Estados
  //
  const [texto, setTexto] = useState('')
  const [tecnologia, setTecnologia] = useState(tecnologias[0].title)
  const [novaTarefa, setNovaTarefa] = useState('')
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [emEdicao, setEmEdicao] = useState<number | null>(null)
  const [textoEdicao, setTextoEdicao] = useState('')

  //
  // E. Handlers
  //
  function adicionarTarefa() {
    if (novaTarefa.trim() === '') return
    setTarefas([...tarefas, { id: Date.now(), texto: novaTarefa }])
    setNovaTarefa('')
  }

  function apagarTarefa(id: number) {
    setTarefas(tarefas.filter((t) => t.id !== id))
  }

  function comecarEdicao(tarefa: Tarefa) {
    setEmEdicao(tarefa.id)
    setTextoEdicao(tarefa.texto)
  }

  function guardarEdicao(id: number) {
    setTarefas(tarefas.map((t) => (t.id === id ? { ...t, texto: textoEdicao } : t)))
    setEmEdicao(null)
  }

  //
  // G. Renderização
  //
  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2>Input de texto</h2>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escreve aqui..."
          className="border border-gray-400 rounded-lg px-3 py-2 w-full bg-white"
        />
        <p>Escreveste: {texto}</p>
      </section>

      <section>
        <h2>Seletor de tecnologia</h2>
        <select
          value={tecnologia}
          onChange={(e) => setTecnologia(e.target.value)}
          className="border border-gray-400 rounded-lg px-3 py-2 bg-white"
        >
          {tecnologias.map((tec) => (
            <option key={tec.title} value={tec.title}>
              {tec.title}
            </option>
          ))}
        </select>
        <p>Escolheste: {tecnologia}</p>
      </section>

      <section>
        <h2>Lista de tarefas</h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            placeholder="Nova tarefa"
            className="border border-gray-400 rounded-lg px-3 py-2 flex-1 bg-white"
          />
          <button
            onClick={adicionarTarefa}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Inserir
          </button>
        </div>

        <ul>
          {tarefas.map((tarefa) => (
            <li key={tarefa.id} className="flex items-center gap-2">
              {emEdicao === tarefa.id ? (
                <>
                  <input
                    type="text"
                    value={textoEdicao}
                    onChange={(e) => setTextoEdicao(e.target.value)}
                    className="border border-gray-400 rounded px-2 py-1 flex-1 bg-white"
                  />
                  <button onClick={() => guardarEdicao(tarefa.id)} className="text-green-700">
                    Guardar
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1">{tarefa.texto}</span>
                  <button onClick={() => comecarEdicao(tarefa)} className="text-blue-700">
                    Editar
                  </button>
                </>
              )}
              <button onClick={() => apagarTarefa(tarefa.id)} className="text-red-600">
                Apagar
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}