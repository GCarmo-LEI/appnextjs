import Image from 'next/image'
import tecnologias from '@/app/data/tecnologias.json'

export default function Tecnologias() {
  //
  // G. Renderização
  //
  return (
    <div>
      <h2>Tecnologias Exploradas</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {tecnologias.map((tec) => {
          return (
            <article
              key={tec.title}
              className="bg-white rounded-xl p-4 shadow flex flex-col items-center gap-2 text-center"
            >
              <Image
                src={`/tecnologias/${tec.image}`}
                alt={`Logotipo de ${tec.title}`}
                width={64}
                height={64}
              />
              <h3 className="font-bold">{tec.title}</h3>
              <p className="text-sm text-gray-700">{tec.description}</p>
              <p className="text-yellow-500">
                {'★'.repeat(tec.rating)}{'☆'.repeat(5 - tec.rating)}
              </p>
            </article>
          )
        })}
      </div>
    </div>
  )
}