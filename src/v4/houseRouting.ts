import type { House, Project } from '@/payload-types'

const STATUS_RANK: Record<House['status'], number> = {
  free: 0,
  reserved: 1,
  sold: 2,
}

export function houseProjectId(house: House): number | string | null {
  if (!house.project) return null
  return typeof house.project === 'object' ? house.project.id : house.project
}

export function projectMatchesHouse(project: Project, house: House): boolean {
  const pid = houseProjectId(house)
  if (pid != null && pid === project.id) return true
  const numMatch = project.name.match(/\d+/)?.[0]
  if (!numMatch) return false
  const rx = new RegExp(`тип\\s*${numMatch}(?!\\d)`, 'i')
  return rx.test(house.title)
}

export function projectHouses(project: Project, houses: House[]): House[] {
  return houses
    .filter((house) => projectMatchesHouse(project, house))
    .sort((a, b) => {
      const rankDiff = STATUS_RANK[a.status] - STATUS_RANK[b.status]
      if (rankDiff !== 0) return rankDiff
      return (a.price ?? 0) - (b.price ?? 0)
    })
}

export function findCanonicalHouseForProject(project: Project, houses: House[]): House | null {
  const matches = projectHouses(project, houses)
  return matches[0] ?? null
}

export function projectToHouseHref(
  project: Project,
  houses: House[],
  fallback = '/v4/doma?view=houses',
): string {
  const canonical = findCanonicalHouseForProject(project, houses)
  return canonical ? `/v4/dom/${canonical.code}` : fallback
}
