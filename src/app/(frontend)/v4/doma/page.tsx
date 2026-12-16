import type { Metadata } from 'next'
import { getCompany, getHouses, getProjects, img, plural } from '@/lib/data'
import { annuity, formatMillions } from '@/lib/format'
import { cleanPhotoUrl, houseView } from '@/lib/view'
import { resolveHouseFrames, resolveProjectFrames } from '@/v4/housePhotography'
import { housePlanAsset, resolveHousePlan } from '@/v4/housePlans'
import { projectToHouseHref } from '@/v4/houseRouting'
import { MotionRoot } from '@/v3/motion/MotionRoot'
import { HousePicker, type CardPhoto, type PickHouse, type PickProjectType } from '@/v3/home/HousePicker'
import { StickyCta } from '@/v3/home/StickyCta'
import { V4Bar, V4Final, V4Fonts, V4Footer, V4PageHead } from '@/v4/Shell'
import { V4Motion } from '@/v4/V4Motion'
import '@/v3/v3.css'
import '@/v4/v4.css'

export const dynamic = 'force-dynamic'

function cleanHouseShortTitle(rawTitle: string, plotNo: number | null | undefined) {
  const [typePart, ...rest] = rawTitle.split(', ')
  const cleanStreet = rest
    .join(', ')
    .replace(/,?\s*уч\.?\s*\d+\s*[–-]\s*\d+/gi, '')
    .replace(/,?\s*уч\.?\s*\d+(?:\s*,\s*\d+)+/gi, '')
    .replace(/,?\s*\d+\s*[–-]\s*\d+$/g, '')
    .replace(/^уч\.\s*/i, '')
    .trim()
  const parts = [typePart]
  if (cleanStreet && !/^\d+$/.test(cleanStreet)) parts.push(cleanStreet)
  if (plotNo != null) parts.push(`уч. № ${plotNo}`)
  return parts.join(', ')
}

export async function generateMetadata(): Promise<Metadata> {
  const houses = (await getHouses({ status: 'free' })).map(houseView)
  const from = houses.length ? Math.min(...houses.map((h) => h.price)) : 0
  return {
    title: { absolute: `Купить готовый кирпичный дом с участком — ${houses.length} ${plural(houses.length, 'дом', 'дома', 'домов')} в продаже${from ? ` от ${formatMillions(from)}` : ''} · Хороший дом` },
    description: 'Готовые кирпичные дома с участком в собственных посёлках на Юге России (Динская, Новая Адыгея) и планировки. В каталоге цены и статусы из прайса застройщика.',
    robots: { index: false, follow: false },
    alternates: { canonical: '/catalog' },
  }
}

export default async function V4Catalog({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams
  const [company, allHouses, projects] = await Promise.all([getCompany(), getHouses(), getProjects()])
  const fam = { rate: company.family?.rate ?? 6, years: company.family?.years ?? 30, minDown: company.family?.minDown ?? 20, limit: company.family?.limit ?? 6_000_000 }
  const houses = allHouses.filter((h) => h.status === 'free')
  const free = houses.map(houseView).sort((a, b) => a.price - b.price)
  const rawByCode = new Map(houses.map((x) => [x.code, x]))
  const projectOf = (h: (typeof houses)[number]) => (typeof h.project === 'object' ? h.project?.id : h.project)

  // Чередуем стартовый ракурс для повторяющихся проектов, чтобы в режиме «Готовые дома» рядом не стояли одинаковые фото.
  const seenPhotoCounts = new Map<string, number>()

  const pick: PickHouse[] = free.map((h) => {
    const raw = rawByCode.get(h.code)
    const proj = raw ? projects.find((p) => p.id === projectOf(raw)) : undefined
    const frames = raw ? resolveHouseFrames(raw, proj) : []
    const exterior = frames.filter((f) => f.role !== 'lifestyle')
    const pool = exterior.length ? exterior : frames
    const baseKey = pool[0]?.src ?? h.photoCard ?? h.photo ?? h.code
    const occ = (seenPhotoCounts.get(baseKey) ?? 0) + 1
    seenPhotoCounts.set(baseKey, occ)
    const primaryIdx = pool.length > 1 ? (occ - 1) % pool.length : 0
    const primary = pool[primaryIdx]
    const hover = pool.length > 1
      ? pool[(primaryIdx + 1) % pool.length]
      : frames.find((f) => f.src !== primary?.src)
    const rotatedExterior = pool.length > 1
      ? [...pool.slice(primaryIdx), ...pool.slice(0, primaryIdx)]
      : pool
    const housePlanAsset = raw ? resolveHousePlan(raw, proj) : undefined
    const housePlanImg = housePlanAsset?.plan3d ?? housePlanAsset?.plan2d
    const photos: CardPhoto[] = rotatedExterior.slice(0, 3).map((f) => ({ src: f.src, alt: f.alt }))
    if (!photos.length && (h.photoCard ?? h.photo)) {
      photos.push({ src: (h.photoCard ?? h.photo)!, alt: h.title })
    }
    if (housePlanImg && !photos.some((x) => x.src === housePlanImg)) {
      photos.push({ src: housePlanImg, alt: `Планировка ${h.title}`, isPlan: true })
    }
    const needDown = h.price ? Math.max(fam.minDown, Math.ceil(((h.price - fam.limit) / h.price) * 100)) : fam.minDown
    const monthlyPay = h.price ? Math.round(annuity(h.price * (1 - needDown / 100), fam.rate, fam.years)) : null
    return {
      code: h.code,
      title: cleanHouseShortTitle(h.title, h.plotNo),
      area: h.area,
      bedrooms: h.bedrooms ?? null,
      plot: h.plot,
      price: h.price,
      estate: h.estateName,
      photo: primary?.src ?? h.photoCard ?? h.photo,
      hoverPhoto: hover?.src !== primary?.src ? hover?.src : undefined,
      photos,
      href: `/v4/dom/${h.code}`,
      caption: primary?.caption ?? 'Изображение проекта',
      monthlyPay,
      familyRate: fam.rate,
      isRender: Boolean(raw?.isRender || proj?.isRender || /tip[-_]?12/i.test(h.code) || /тип\s*12/i.test(h.title)),
    }
  })

  const projectTypes: PickProjectType[] = projects
    .map((p) => {
      const mine = free.filter((h) => {
        const raw = houses.find((x) => x.code === h.code)
        return raw ? projectOf(raw) === p.id : false
      })
      const prices = mine.map((h) => h.price).filter((x) => x > 0)
      const fromPrice = prices.length ? Math.min(...prices) : null
      const maxPrice = prices.length ? Math.max(...prices) : null
      const needDown = fromPrice ? Math.max(fam.minDown, Math.ceil(((fromPrice - fam.limit) / fromPrice) * 100)) : fam.minDown
      const monthlyPay = fromPrice ? Math.round(annuity(fromPrice * (1 - needDown / 100), fam.rate, fam.years)) : null
      const numMatch = p.name.match(/\d+/)
      const byEstate = new Map<string, number>()
      mine.forEach((h) => byEstate.set(h.estateName, (byEstate.get(h.estateName) ?? 0) + 1))
      const estatesSummary = [...byEstate.entries()]
        .map(([name, cnt]) => `${name} (${cnt})`)
        .join(', ')

      const pFrames = resolveProjectFrames(p)
      const pExterior = pFrames.filter((f) => f.role !== 'lifestyle')
      const primary = pExterior[0] ?? pFrames[0]
      const hover = pExterior.find((f) => f.src !== primary?.src) ?? pFrames.find((f) => f.src !== primary?.src)
      const sampleRaw = mine[0] ? rawByCode.get(mine[0].code) : allHouses.find((x) => projectOf(x) === p.id)
      const planAsset = sampleRaw ? resolveHousePlan(sampleRaw, p) : housePlanAsset('', p.slug)
      const fallbackPlan = img(p.plan, 'wide')
      const resolvedPlan = planAsset?.plan2d ?? fallbackPlan
      const projectPlanImg = planAsset?.plan3d ?? resolvedPlan
      const photos: CardPhoto[] = pExterior.slice(0, 3).map((f) => ({ src: f.src, alt: f.alt }))
      if (!photos.length) {
        const legacy = primary?.src ?? cleanPhotoUrl(img(p.photo, 'wide'))
        if (legacy) photos.push({ src: legacy, alt: p.name })
      }
      if (projectPlanImg && !photos.some((x) => x.src === projectPlanImg)) {
        photos.push({ src: projectPlanImg, alt: `Планировка ${p.name}`, isPlan: true })
      }

      return {
        slug: p.slug,
        num: numMatch ? Number(numMatch[0]) : 99,
        name: p.name,
        area: p.area ?? null,
        bedrooms: p.bedrooms ?? null,
        storeys: p.storeys === 2 ? '2 этажа' : p.mansard ? '1 этаж + мансарда' : '1 этаж',
        photo: primary?.src ?? cleanPhotoUrl(img(p.photo, 'wide')),
        hoverPhoto: hover?.src && hover.src !== primary?.src ? hover.src : undefined,
        photos,
        plan: resolvedPlan,
        plan3d: planAsset?.plan3d,
        free: mine.length,
        fromPrice,
        maxPrice,
        monthlyPay,
        familyRate: fam.rate,
        isRender: Boolean(p.isRender || p.slug === 'tip-12'),
        href: projectToHouseHref(p, allHouses, '/v4/doma'),
        estates: [...byEstate.keys()],
        estatesSummary: estatesSummary || undefined,
        plotOptions: mine.map((h) => ({
          code: h.code,
          label: h.plotNo != null ? `уч. № ${h.plotNo}` : cleanHouseShortTitle(h.title, h.plotNo),
          estate: h.estateName,
          area: h.area,
          plot: h.plot,
          price: h.price,
          href: `/v4/dom/${h.code}`,
        })),
      }
    })
    .sort((a, b) => Number(b.free > 0) - Number(a.free > 0) || a.num - b.num)

  return (
    <div className="v3 v4">
      <V4Fonts />
      <V4Bar phone={company.phone} always />
      <MotionRoot>
        <V4Motion />
        <V4PageHead
          eyebrow="Каталог домов и проектов"
          ghost="Дома"
          title="Дома в продаже"
          em="и планировки"
          lead={`${projectTypes.length} ${plural(projectTypes.length, 'типовой проект', 'типовых проекта', 'типовых проектов')} и ${free.length} ${plural(free.length, 'готовый дом', 'готовых дома', 'готовых домов')} с участком. Листайте ракурсы прямо на карточке или переключитесь на все дома в продаже.`}
        />
        <section className="v3-sec v4-sec" style={{ paddingTop: 0 }}>
          <div className="v3-wrap">
            <HousePicker houses={pick} projectTypes={projectTypes} catalogHref="/v4/doma" grid typeFilter initialMode={view === 'houses' ? 'houses' : 'types'} />
          </div>
        </section>
        <V4Final company={company} context="Каталог v4: запись на показ" />
        <V4Footer since={company.since} phone={company.phone} />
      </MotionRoot>
      <StickyCta phone={company.phone} />
    </div>
  )
}
