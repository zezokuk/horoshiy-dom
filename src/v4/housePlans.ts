import type { House, Media, Project } from '@/payload-types'
import { roomsView, type RoomLabel } from '@/lib/view'

export type HousePlanAsset = {
  plan2d?: string
  plan3d?: string
  rooms?: RoomLabel[]
}

const TIP3: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-3/tip-3--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-3/tip-3--plan-3d.webp',
  rooms: [
    { name: 'Спальня', area: 12.5, x: 15, y: 36 },
    { name: 'Спальня', area: 12.5, x: 30, y: 36 },
    { name: 'Спальня', area: 13.3, x: 46, y: 36 },
    { name: 'Кухня-гостиная', area: 31.4, x: 75, y: 40 },
    { name: 'Коридор', area: 12.8, x: 44, y: 58 },
    { name: 'Санузел', area: 5.4, x: 21, y: 72 },
    { name: 'Кладовая', area: 4.9, x: 35, y: 72 },
    { name: 'Прихожая', area: 5.1, x: 61, y: 72 },
  ],
}

const TIP5: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-5/tip-5--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-5/tip-5--plan-3d.webp',
  rooms: [
    { name: 'Кухня-гостиная', area: 27.2, x: 33, y: 31 },
    { name: 'Терраса', area: 19.7, x: 59, y: 18 },
    { name: 'Санузел', area: 4.6, x: 50, y: 38 },
    { name: 'Спальня', area: 13.6, x: 70, y: 40 },
    { name: 'Санузел', area: 3.0, x: 29, y: 58 },
    { name: 'Прихожая', area: 11.0, x: 51, y: 67 },
    { name: 'Спальня', area: 14.6, x: 29, y: 78 },
    { name: 'Гостевая', area: 13.0, x: 70, y: 73 },
  ],
}

const TIP5_V3: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-5-v3/tip-5-v3--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-5-v3/tip-5-v3--plan-3d.webp',
  rooms: [
    { name: 'Терраса', area: 16.5, x: 70, y: 15 },
    { name: 'Спальня', area: 13.6, x: 26, y: 36 },
    { name: 'Санузел', area: 4.8, x: 49, y: 35 },
    { name: 'Кухня-гостиная', area: 18.5, x: 73, y: 41 },
    { name: 'Прихожая', area: 11.4, x: 49, y: 58 },
    { name: 'Спальня', area: 13.0, x: 25, y: 68 },
    { name: 'Гостевая', area: 13.0, x: 75, y: 73 },
  ],
}

const TIP5_V4: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-5-v4/tip-5-v4--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-5-v4/tip-5-v4--plan-3d.webp',
  rooms: [
    { name: 'Кухня-гостиная', area: 26.2, x: 41, y: 26 },
    { name: 'Спальня', area: 14.4, x: 73, y: 26 },
    { name: 'Санузел', area: 5.2, x: 25, y: 50 },
    { name: 'Холл', area: 11.8, x: 49, y: 47 },
    { name: 'Санузел', area: 3.1, x: 73, y: 50 },
    { name: 'Прихожая', area: 3.7, x: 46, y: 69 },
    { name: 'Спальня', area: 13.2, x: 26, y: 79 },
    { name: 'Гостевая', area: 12.1, x: 74, y: 73 },
  ],
}

const TIP2_V3: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-2-v3/tip-2-v3--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-2-v3/tip-2-v3--plan-3d.webp',
  rooms: [
    { name: 'Кухня-гостиная', area: 27.9, x: 32, y: 26 },
    { name: 'Санузел', area: 4.6, x: 51, y: 37 },
    { name: 'Спальня', area: 13.2, x: 71, y: 39 },
    { name: 'Санузел', area: 3.0, x: 27, y: 55 },
    { name: 'Прихожая', area: 11.0, x: 50, y: 65 },
    { name: 'Спальня', area: 14.1, x: 26, y: 76 },
    { name: 'Гостевая', area: 12.7, x: 71, y: 71 },
  ],
}

const TIP2_V4: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-2-v4/tip-2-v4--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-2-v4/tip-2-v4--plan-3d.webp',
  rooms: [
    { name: 'Гостевая', area: 11.1, x: 26, y: 24 },
    { name: 'Кухня-гостиная', area: 27.7, x: 64, y: 29 },
    { name: 'Санузел', area: 1.7, x: 28, y: 40 },
    { name: 'Санузел', area: 4.6, x: 28, y: 54 },
    { name: 'Коридор', area: 11.2, x: 49, y: 54 },
    { name: 'Прихожая', area: 4.5, x: 67, y: 58 },
    { name: 'Спальня', area: 12.3, x: 28, y: 77 },
    { name: 'Спальня', area: 12.2, x: 52, y: 77 },
  ],
}

const TIP2_V5: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-2-v5/tip-2-v5--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-2-v5/tip-2-v5--plan-3d.webp',
  rooms: [
    { name: 'Кухня-гостиная', area: 27.7, x: 37, y: 26 },
    { name: 'Спальня', area: 12.7, x: 72, y: 25 },
    { name: 'Санузел', area: 1.7, x: 73, y: 42 },
    { name: 'Кладовая', area: 3.4, x: 22, y: 55 },
    { name: 'Прихожая', area: 4.5, x: 32, y: 57 },
    { name: 'Коридор', area: 11.2, x: 51, y: 55 },
    { name: 'Санузел', area: 4.6, x: 73, y: 57 },
    { name: 'Гостевая', area: 12.2, x: 49, y: 77 },
    { name: 'Спальня', area: 12.3, x: 73, y: 77 },
  ],
}

const TIP6_V3: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-6-v3/tip-6-v3--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-6-v3/tip-6-v3--plan-3d.webp',
  rooms: [
    { name: 'Кухня-гостиная', area: 23.5, x: 32, y: 27 },
    { name: 'Санузел', area: 3.0, x: 58, y: 25 },
    { name: 'Спальня', area: 13.8, x: 75, y: 27 },
    { name: 'Бойлерная', area: 2.7, x: 18, y: 54 },
    { name: 'Прихожая', area: 3.6, x: 28, y: 57 },
    { name: 'Коридор', area: 8.8, x: 49, y: 51 },
    { name: 'Санузел', area: 5.0, x: 75, y: 55 },
    { name: 'Гостевая', area: 13.0, x: 51, y: 74 },
    { name: 'Спальня', area: 15.3, x: 76, y: 76 },
  ],
}

const TIP1_V2: HousePlanAsset = {
  plan2d: '/v4/houses/v6/tip-1-v2/tip-1-v2--plan-2d.webp',
  plan3d: '/v4/houses/v6/tip-1-v2/tip-1-v2--plan-3d.webp',
  rooms: [
    { name: 'Терраса', area: 16.3, x: 24, y: 25 },
    { name: 'Кухня-гостиная', area: 21.7, x: 49, y: 26 },
    { name: 'Спальня', area: 13.5, x: 73, y: 26 },
    { name: 'Прихожая', area: 11.4, x: 52, y: 52 },
    { name: 'Санузел', area: 4.6, x: 73, y: 49 },
    { name: 'Санузел', area: 1.7, x: 73, y: 63 },
    { name: 'Спальня', area: 14.3, x: 51, y: 77 },
    { name: 'Спальня', area: 12.8, x: 73, y: 78 },
  ],
}

const TIP1_CLASSIC: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-1/tip-1--plan-2d.webp' }
const TIP4: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-4/tip-4--plan-2d.webp' }
const TIP6: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-6/tip-6--plan-2d.webp' }
const TIP6_V2: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-6-v2/tip-6-v2--plan-2d.webp' }
const TIP7: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-7/tip-7--plan-2d.webp' }
const TIP8: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-8/tip-8--plan-2d.webp' }
const TIP9: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-9/tip-9--plan-2d.webp' }
const TIP10: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-10/tip-10--plan-2d.webp' }
const TIP11: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-11/tip-11--plan-2d.webp' }
const TIP12: HousePlanAsset = { plan2d: '/v4/houses/v6/tip-12/tip-12--plan-2d.webp' }

const PLANS_BY_CODE: Record<string, HousePlanAsset> = {
  'kr-tip3': TIP3,
  'kr-tip5-v2': TIP5,
  'di-tip5': TIP5,
  'yv-tip5': TIP5,
  'yv-tip5-v2': TIP5,
  'ka-tip5-v2-a': TIP5,
  'ka-tip5-v2-b': TIP5,
  'di-tip5-v3': TIP5_V3,
  'di-18-tip5-v3': TIP5_V3,
  'di-300-2-tip5-v4': TIP5_V4,
  'di-23-tip5-v4': TIP5_V4,
  'di-tam-5-tip5-v4': TIP5_V4,
  'di-tip5-v4': TIP5_V4,
  'di-26-tip2-v3': TIP2_V3,
  'di-tip2-v3': TIP2_V3,
  'yv-tip2-v3': TIP2_V3,
  'ka-tip2': TIP2_V4,
  'di-tip2-v4': TIP2_V4,
  'di-22-tip2-v4': TIP2_V4,
  'di-tip2-v5': TIP2_V5,
  'di-tip6-v3': TIP6_V3,
  'di-25-tip6-v3': TIP6_V3,
  'di-tam-1-tip6': TIP6,
  'di-tip6': TIP6,
  'di-tip6-v2': TIP6_V2,
  'ka-tip6-v2': TIP6_V2,
  'di-tip1-v2': TIP1_V2,
  'di-tam-6-tip1-v2': TIP1_V2,
  'di-tip1': TIP1_CLASSIC,
  'ka-tip1': TIP1_CLASSIC,
  'yv-tip1': TIP1_CLASSIC,
  'yv-tip4': TIP4,
  'ka-tip7': TIP7,
  'di-tip8': TIP8,
  'yv-tip9': TIP9,
  'dr-tip10': TIP10,
  'di-tip11': TIP11,
  'di-tip12': TIP12,
  'di-tam-3-tip12': TIP12,
  'di-300-1-tip12': TIP12,
}

const PLANS_BY_SLUG: Record<string, HousePlanAsset> = {
  'tip-1': TIP1_CLASSIC,
  'tip-2': TIP2_V4,
  'tip-3': TIP3,
  'tip-4': TIP4,
  'tip-5': TIP5,
  'tip-5-v3': TIP5_V3,
  'tip-6': TIP6,
  'tip-6-v3': TIP6_V3,
  'tip-7': TIP7,
  'tip-8': TIP8,
  'tip-9': TIP9,
  'tip-10': TIP10,
  'tip-11': TIP11,
  'tip-12': TIP12,
}

export function housePlanAsset(code: string, projectSlug?: string | null): HousePlanAsset {
  return PLANS_BY_CODE[code] ?? (projectSlug ? PLANS_BY_SLUG[projectSlug] : undefined) ?? {}
}

function customMediaUrl(m: number | Media | null | undefined, isLegacy: (name: string) => boolean): string | undefined {
  if (!m || typeof m !== 'object') return undefined
  const name = m.filename || ''
  if (name && isLegacy(name)) return undefined
  return m.sizes?.wide?.url || m.url || undefined
}

const isLegacyPlan = (name: string) => /^plan-\d+.*\.webp$/i.test(name)
const isLegacyRender = (name: string) => /^render-tip-5\.webp$/i.test(name)

/**
 * Приоритет: 1) новые 3D/2D файлы, загруженные в админке (/admin),
 * 2) чистые v6-рендеры 3D/2D без рамок Т-Банка,
 * 3) стандартные не-legacy поля проекта.
 */
export function resolveHousePlan(house: House, project?: Project | null): HousePlanAsset {
  const base = housePlanAsset(house.code, project?.slug)
  const cms3d = customMediaUrl(house.plan3d, () => false) ?? customMediaUrl(project?.render, isLegacyRender)
  const cms2d = customMediaUrl(house.plan, isLegacyPlan) ?? customMediaUrl(project?.plan, isLegacyPlan)
  const cmsRooms = cms3d && project?.rooms?.length ? roomsView(project) : undefined
  return {
    plan2d: cms2d ?? base.plan2d,
    plan3d: cms3d ?? base.plan3d,
    rooms: cmsRooms ?? base.rooms,
  }
}
