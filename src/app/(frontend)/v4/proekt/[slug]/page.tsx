import { notFound, redirect } from 'next/navigation'
import { getHouses, getProject } from '@/lib/data'
import { projectToHouseHref } from '@/v4/houseRouting'

export const dynamic = 'force-dynamic'

export default async function LegacyProjectRedirect({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const project = await getProject((await params).slug)
  if (!project) notFound()
  const houses = await getHouses()
  redirect(projectToHouseHref(project, houses, '/v4/doma?view=houses'))
}
