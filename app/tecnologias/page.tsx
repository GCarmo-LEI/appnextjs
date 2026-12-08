import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaCard from '@/components/TecnologiaCard/TecnologiaCard'

export default function Tecnologias() {
  //
  // G. Renderização
  //
  return (
    <div>
      <h2>Tecnologias Exploradas</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {tecnologias.map((tec, i) => (
          <TecnologiaCard key={tec.title} tecnologia={tec} index={i} />
        ))}
      </div>
    </div>
  )
}