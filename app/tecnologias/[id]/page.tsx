import { notFound } from 'next/navigation'
import tecnologias from '@/app/data/tecnologias.json'
import TecnologiaDetailsCard from '@/components/TecnologiaDetailsCard/TecnologiaDetailsCard'

export function generateStaticParams() {
  return tecnologias.map((_, i) => ({ id: String(i) }))
}

export default async function TecnologiaPage({ params }: PageProps<'/tecnologias/[id]'>) {
  //
  // B. Dados
  //
  const { id } = await params
  const tecnologia = tecnologias[Number(id)]

  if (!tecnologia) notFound()

  //
  // G. Renderização
  //
  return <TecnologiaDetailsCard tecnologia={tecnologia} />
}