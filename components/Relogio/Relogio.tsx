'use client'

import { useEffect, useState } from 'react'

export default function Relogio() {
  //
  // A. Gestão de Estados
  //
  const [hora, setHora] = useState('')

  //
  // F. Efeitos
  //
  useEffect(() => {
    const atualizar = () => setHora(new Date().toLocaleTimeString('pt-PT'))
    atualizar()
    const intervalo = setInterval(atualizar, 1000)
    return () => clearInterval(intervalo)
  }, [])

  //
  // G. Renderização
  //
  return <span>{hora}</span>
}