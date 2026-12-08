'use client'

export default function Caracteristicas() {
  //
  // C. Dados
  //
  const caracteristicas = [
    'JSX, sintaxe que mistura HTML e JS.',
    'Componentes, funções que retornam JSX.',
    'Componentes Reutilizáveis e Modulares.',
    'Roteamento Automático e APIs.',
    'Hooks: useState, useEffect e useSWR.',
    'Renderização Rápida e SEO Friendly.',
    'TypeScript Seguro e Escalável.',
    'Comunidade Ativa e Popularidade.'
  ]

  //
  // E. Handlers
  //
  function mostrarAleatoria() {
    const i = Math.floor(Math.random() * caracteristicas.length)
    alert(`Característica aleatória: ${caracteristicas[i]}`)
  }

  //
  // G. Renderização
  //
  return (
    <div>
      <h2>Características do React e Next.js</h2>
      <ul>
        {caracteristicas.map((caracteristica, i) => {
          return <li key={i}>{caracteristica}</li>
        })}
      </ul>
      <button
        onClick={mostrarAleatoria}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Característica aleatória
      </button>
    </div>
  )
}