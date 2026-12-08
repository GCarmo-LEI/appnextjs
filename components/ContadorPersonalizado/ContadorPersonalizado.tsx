'use client'

import { useEffect, useState } from 'react'

interface ContadorPersonalizadoProps {
  title: string
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {
  //
  // A. Gestão de Estados
  //
  const [likes, setLikes] = useState(0)
  const chave = `likes-${title}`

  //
  // E. Handlers
  //
  function darLike() {
    const novo = likes + 1
    setLikes(novo)
    localStorage.setItem(chave, String(novo))
  }

  //
  // F. Efeitos
  //
  useEffect(() => {
    const guardado = localStorage.getItem(chave)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (guardado) setLikes(Number(guardado))
  }, [chave])

  //
  // G. Renderização
  //
  return (
    <button
      onClick={darLike}
      className="bg-pink-500 text-white px-3 py-1 rounded-full hover:bg-pink-600"
    >
      ❤️ {likes}
    </button>
  )
}