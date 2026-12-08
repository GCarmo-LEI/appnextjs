import Image from 'next/image'
import Link from 'next/link'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'
import { Tecnologia } from '@/types/tecnologia'

interface TecnologiaCardProps {
  tecnologia: Tecnologia
  index: number
}

export default function TecnologiaCard({ tecnologia, index }: TecnologiaCardProps) {
  return (
    <article className="bg-white rounded-xl p-4 shadow flex flex-col items-center gap-2 text-center">
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logotipo de ${tecnologia.title}`}
        width={64}
        height={64}
      />
      <h3 className="font-bold">{tecnologia.title}</h3>
      <p className="text-yellow-500">
        {'★'.repeat(tecnologia.rating)}{'☆'.repeat(5 - tecnologia.rating)}
      </p>
      <div className="flex items-center gap-3">
        <ContadorPersonalizado title={tecnologia.title} />
        <Link href={`/tecnologias/${index}`} className="text-blue-700 hover:underline">
          Ver detalhes
        </Link>
      </div>
    </article>
  )
}