import Image from 'next/image'
import Link from 'next/link'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'
import { Tecnologia } from '@/types/tecnologia'

interface TecnologiaDetailsCardProps {
  tecnologia: Tecnologia
}

export default function TecnologiaDetailsCard({ tecnologia }: TecnologiaDetailsCardProps) {
  return (
    <article className="bg-white rounded-xl p-6 shadow flex flex-col items-center gap-3 text-center">
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logotipo de ${tecnologia.title}`}
        width={120}
        height={120}
      />
      <h2>{tecnologia.title}</h2>
      <p>{tecnologia.description}</p>
      <p className="text-yellow-500 text-xl">
        {'★'.repeat(tecnologia.rating)}{'☆'.repeat(5 - tecnologia.rating)}
      </p>
      <ContadorPersonalizado title={tecnologia.title} />
      <Link href="/tecnologias" className="text-blue-700 hover:underline">
        ← Voltar às tecnologias
      </Link>
    </article>
  )
}