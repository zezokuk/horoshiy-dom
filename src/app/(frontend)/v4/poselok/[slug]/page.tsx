import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PlotPicker } from '@/components/home/PlotPicker'
import { getCompany, getEstate, getHouses, getProjects, img, plural } from '@/lib/data'
import { annuity, formatArea, formatMillions } from '@/lib/format'
import { JsonLd, breadcrumbsLd, estateLd } from '@/lib/seo'
import { mainHref } from '@/lib/site'
import { cleanPhotoUrl, estateSale, estateView, genplanEstate, houseView } from '@/lib/view'
import { projectCleanPhoto, resolveHouseFrames } from '@/v4/housePhotography'
import { housePlanAsset, resolveHousePlan } from '@/v4/housePlans'
import { projectToHouseHref } from '@/v4/houseRouting'
import { MotionRoot } from '@/v3/motion/MotionRoot'
import { HousePicker, type CardPhoto, type PickHouse } from '@/v3/home/HousePicker'
import { StickyCta } from '@/v3/home/StickyCta'
import { EstateGenplan } from '@/v4/EstateGenplan'
import { ESTATE_GENPLANS } from '@/v4/estateGenplans'
import { V4Bar, V4Final, V4Fonts, V4Footer } from '@/v4/Shell'
import { v4img } from '@/v4/images'
import { NOVOVELICHKOVSKAYA_PROMO, VILLAGE_META } from '@/v4/villageData'
import type { Region } from '@/payload-types'
import '@/v3/v3.css'
import '@/v4/v4.css'
import '@/v4/villagePages.css'

/**
 * v4 · продающая страница посёлка:
 *  - Для Динской: компактная шапка + сразу интерактивный генплан 36 участков + паспорт + живой видеоотзыв + типы и список домов.
 *  - Для Новой Адыгеи, Козета, Калины, Нововеличковской: Split Hero (паспорт + аэросъёмка/3D-генплан Козета/промо) -> фото-блок окружения -> типы домов -> похожие в продаже (для заселённых).
 */
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const e = await getEstate(slug)
  if (!e) return {}
  const houses = await getHouses({ estate: e.id })
  const v = estateView(e, houses)
  return {
    title: { absolute: `Дома в посёлке «${e.name}», ${e.place ?? ''}${v.priceFrom ? ` — от ${formatMillions(v.priceFrom)}` : ''} · Хороший дом` },
    description: `${e.kind || 'Посёлок'} «${e.name}»: ${estateSale(v).toLowerCase()}. ${e.tagline ?? ''}`.trim(),
    robots: { index: false, follow: false },
    alternates: { canonical: v.href },
  }
}

export default async function V4Estate({ params }: Props) {
  const { slug } = await params
  const e = await getEstate(slug)
  if (!e) notFound()
  const [company, houses, allHouses, projects] = await Promise.all([getCompany(), getHouses({ estate: e.id }), getHouses(), getProjects()])
  const region = (typeof e.region === 'object' ? e.region : undefined) as Region | undefined
  const v = estateView(e, houses)
  const meta = VILLAGE_META[e.slug]
  const hideHomeCount = e.slug === 'yuzhnyy-veter' || e.slug === 'kalina'
  const all = houses.map(houseView)
  const free = all.filter((h) => h.status === 'free').sort((a, b) => a.price - b.price)
  const fam = { rate: company.family?.rate ?? 6, years: company.family?.years ?? 30, minDown: company.family?.minDown ?? 20, limit: company.family?.limit ?? 6_000_000 }
  const rawByCode = new Map(houses.map((x) => [x.code, x]))
  const seenPhotoCounts = new Map<string, number>()

  const buildPickHouse = (raw: (typeof allHouses)[number]): PickHouse => {
    const h = houseView(raw)
    const pid = typeof raw.project === 'object' ? raw.project?.id : raw.project
    const proj = projects.find((p) => p.id === pid)
    const frames = resolveHouseFrames(raw, proj)
    const exterior = frames.filter((f) => f.role !== 'lifestyle')
    const pool = exterior.length ? exterior : frames
    const baseKey = pool[0]?.src ?? h.photoCard ?? h.photo ?? h.code
    const occ = (seenPhotoCounts.get(baseKey) ?? 0) + 1
    seenPhotoCounts.set(baseKey, occ)
    const primaryIdx = pool.length > 1 ? (occ - 1) % pool.length : 0
    const primary = pool[primaryIdx]
    const hover = pool.length > 1 ? pool[(primaryIdx + 1) % pool.length] : frames.find((f) => f.src !== primary?.src)
    const rotatedExterior = pool.length > 1
      ? [...pool.slice(primaryIdx), ...pool.slice(0, primaryIdx)]
      : pool
    const housePlanInfo = resolveHousePlan(raw, proj)
    const housePlanImg = housePlanInfo.plan3d ?? housePlanInfo.plan2d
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
      title: h.title,
      area: h.area,
      bedrooms: h.bedrooms ?? null,
      plot: h.plot,
      price: h.price,
      estate: h.estateName,
      photo: primary?.src ?? h.photoCard ?? h.photo,
      hoverPhoto: hover?.src && hover.src !== primary?.src ? hover.src : undefined,
      photos,
      href: `/v4/dom/${h.code}`,
      caption: primary?.caption ?? 'Изображение проекта',
      monthlyPay,
      familyRate: fam.rate,
      isRender: Boolean(raw?.isRender || proj?.isRender || /tip[-_]?12/i.test(h.code) || /тип\s*12/i.test(h.title)),
    }
  }

  const pick: PickHouse[] = free.map((h) => {
    const raw = rawByCode.get(h.code)
    return raw ? buildPickHouse(raw) : {
      code: h.code,
      title: h.title,
      area: h.area,
      bedrooms: h.bedrooms ?? null,
      plot: h.plot,
      price: h.price,
      estate: h.estateName,
      photo: h.photoCard ?? h.photo,
      href: `/v4/dom/${h.code}`,
      caption: 'Изображение проекта',
      monthlyPay: null,
      familyRate: fam.rate,
    }
  })

  // Для заселённых локаций (Козет, Калина) — перелив в 3 актуальных свободных дома в продаже
  const altFreePicks: PickHouse[] =
    free.length === 0 && e.status === 'soldOut'
      ? allHouses
          .filter((h) => h.status === 'free' && (h.price ?? 0) > 0)
          .sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
          .filter((h, _, arr) => {
            // Стараемся взять разные типы
            const pid = typeof h.project === 'object' ? h.project?.id : h.project
            return arr.findIndex((x) => (typeof x.project === 'object' ? x.project?.id : x.project) === pid) === arr.indexOf(h)
          })
          .slice(0, 3)
          .map(buildPickHouse)
      : []

  const plot = free.length && e.status !== 'planned' ? [{ name: e.name, href: v.href, estate: genplanEstate(e, all.length), houses: all }] : []
  const hasInteractiveGenplan = Boolean(ESTATE_GENPLANS[e.slug])
  const showGenplan = hasInteractiveGenplan || free.length > 1
  const map = e.lat && e.lng ? `https://yandex.ru/maps/?pt=${e.lng},${e.lat}&z=15&l=map` : null

  const projectIdOf = (h: (typeof houses)[number]) => (typeof h.project === 'object' ? h.project?.id : h.project)
  const estateTypes = projects
    .map((p) => {
      const exactNum = p.name.match(/\d+/)?.[0]
      const nameRx = exactNum ? new RegExp(`тип\\s*${exactNum}(?!\\d)`, 'i') : null
      const mineAll = houses.filter((h) => projectIdOf(h) === p.id || (nameRx ? nameRx.test(h.title) : false))
      if (mineAll.length === 0) return null
      const mineFree = mineAll.filter((h) => h.status === 'free').sort((a, b) => a.price - b.price)
      const sampleRaw = mineFree[0] ?? mineAll[0]
      const sample = houseView(sampleRaw)
      const prices = mineFree.map((h) => h.price ?? 0).filter((x) => x > 0)
      const plotSizes = (mineFree.length ? mineFree : mineAll)
        .map((h) => Number.parseFloat((h.plot ?? '').replace(',', '.')))
        .filter((x) => Number.isFinite(x) && x > 0)
      const resolvedSample = resolveHousePlan(sampleRaw, p)
      return {
        slug: p.slug,
        num: exactNum ? Number(exactNum) : 99,
        name: p.name,
        photo: projectCleanPhoto(p.slug) ?? cleanPhotoUrl(img(p.photo, 'wide')) ?? sample.photo ?? sample.photoCard,
        plan: resolvedSample.plan2d ?? housePlanAsset(sampleRaw.code, p.slug).plan2d ?? img(p.plan, 'wide') ?? sample.plan,
        area: p.area ?? sample.area ?? null,
        mansard: p.mansard ?? sample.mansard ?? null,
        storeys: p.storeys ?? (sample.storeys === 2 ? 2 : 1),
        bedrooms: p.bedrooms ?? sample.bedrooms ?? null,
        totalInEstate: mineAll.length,
        freeInEstate: mineFree.length,
        minPrice: prices.length ? Math.min(...prices) : null,
        minPlot: plotSizes.length ? Math.min(...plotSizes) : null,
        targetHref: mineFree[0]
          ? `/v4/dom/${mineFree[0].code}`
          : projectToHouseHref(p, allHouses, `/v4/dom/${sampleRaw.code}`),
      }
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => a.num - b.num)

  const facts =
    e.status === 'planned'
      ? [
          { v: 'От 6,7 млн ₽', l: 'ориентир цены на старте' },
          { v: 'Закрытый', l: 'охраняемый коттеджный посёлок' },
          { v: 'Кирпич', l: 'проекты московского архитектора' },
          { v: 'Лист ожидания', l: 'ранний доступ к планировкам' },
        ]
      : e.slug === 'yuzhnyy-veter'
        ? [
            { v: 'Заселён', l: 'все дома реализованы' },
            { v: String(estateTypes.length || 5), l: plural(estateTypes.length || 5, 'тип дома в посёлке', 'типа домов в посёлке', 'типов домов в посёлке') },
            { v: 'Хеттская, 1', l: 'офис продаж прямо на месте' },
            { v: '7 мин', l: 'паром до центра Краснодара' },
          ]
        : e.slug === 'kalina'
          ? [
              { v: 'Заселён', l: 'все дома реализованы' },
              { v: 'Калинина, 12', l: 'камерная жилая улица' },
              { v: '2 мин', l: 'пешком до школы №10' },
              { v: 'Центральная', l: 'вода, 15 кВт, газ по меже' },
            ]
          : [
              !hideHomeCount && e.homes ? { v: String(e.homes), l: plural(e.homes, 'участок в посёлке', 'участка в посёлке', 'участков в посёлке') } : null,
              free.length > 0
                ? { v: String(free.length), l: `${plural(free.length, 'дом', 'дома', 'домов')} в продаже` }
                : { v: 'Заселён', l: 'все дома реализованы' },
              v.priceFrom ? { v: formatMillions(v.priceFrom), l: 'стоимость дома с участком от' } : null,
              estateTypes.length > 0
                ? { v: String(estateTypes.length), l: plural(estateTypes.length, 'тип дома в посёлке', 'типа домов в посёлке', 'типов домов в посёлке') }
                : (e.nearby ?? [])[0]
                  ? { v: e.nearby![0].value, l: `до «${e.nearby![0].label}»` }
                  : null,
            ].filter((f): f is { v: string; l: string } => f !== null)

  const hasGenplan = showGenplan && (hasInteractiveGenplan || plot.length > 0)
  const engineeringItems = [...(e.utilities ?? []), ...(e.infrastructure ?? []), ...(e.extras ?? [])]
  const hasInfo =
    (e.nearby ?? []).length > 0 ||
    engineeringItems.length > 0 ||
    Boolean(e.address) ||
    Boolean(meta?.infraCards?.length) ||
    Boolean(meta?.reviewVideo)

  const splitVisualSrc = e.slug === 'yuzhnyy-veter' && meta?.genplanImage ? meta.genplanImage : meta?.cover ?? '/v4/estates/v6/krasnaya-39.webp'
  const splitVisualCap = e.slug === 'yuzhnyy-veter' ? (meta?.genplanCaption ?? meta?.hook) : (meta?.hook || e.tagline || e.address)

  return (
    <div className="v3 v4 v4-house">
      <V4Fonts />
      {region && <JsonLd data={estateLd(e, region, free)} />}
      <JsonLd data={breadcrumbsLd([{ name: 'Главная', url: mainHref('/') }, { name: 'Посёлки', url: '/v4/poselki' }, { name: e.name, url: v.href }])} />
      <V4Bar phone={company.phone} always />
      <MotionRoot>
        {/* 1. Для всех посёлков с интерактивным генпланом — компактная шапка + сразу генплан на 1-м экране */}
        {hasInteractiveGenplan ? (
          <>
            <section className="v4-estate-hero v4-estate-hero--compact">
              <div className="v3-wrap">
                <nav className="v4-dom__crumbs" aria-label="Навигация">
                  <a href="/v4">Главная</a>
                  <span aria-hidden>/</span>
                  <a href="/v4/poselki">Посёлки</a>
                  <span aria-hidden>/</span>
                  <span>{e.name}</span>
                </nav>
                <div className="v4-estate-compact-row">
                  <div className="v4-estate-compact-title">
                    <h1 className="v4-dom-h1">{e.name}</h1>
                    <span className={`v3-status${e.status !== 'selling' ? ' v3-status--off' : ''}`}>
                      <i />
                      {free.length > 0
                        ? `${free.length} в продаже${v.priceFrom ? ` · от ${formatMillions(v.priceFrom)}` : ''}`
                        : estateSale(v)}
                    </span>
                  </div>
                  <div className="v4-estate-compact-links">
                    <a className="v4-pik-btn" href="#o-poselke">
                      <span>О посёлке</span>
                    </a>
                    {estateTypes.length > 0 && (
                      <a className="v4-pik-btn" href="#tipy-poselka">
                        <span>Типы домов ({estateTypes.length})</span>
                      </a>
                    )}
                    {map && (
                      <a className="v4-pik-btn v4-pik-btn--map" href={map} target="_blank" rel="noreferrer">
                        <span>Яндекс Карты</span>
                        <i className="v4-pik-mapdot" aria-hidden />
                      </a>
                    )}
                    <a className="v4-pik-btn v4-pik-btn--accent" href="#evf-form">
                      <span>Записаться на показ</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>

            <section className="v3-sec v3-sec--mist v4-sec v4-estate-genplan v4-estate-genplan--first" id="genplan">
              <div className="v3-wrap">
                <EstateGenplan slug={e.slug} houses={all} family={fam} infrastructure={e.infrastructure ?? []} nearby={e.nearby ?? []} hideEstateLink />
              </div>
            </section>

            <section className="v3-sec v4-sec v4-estate-about--below">
              <div className="v3-wrap">
                <div className="v4-estate-top">
                  <div className="v4-estate-top__text">
                    <p className="v4-num"><b>01</b> / Паспорт посёлка</p>
                    <h2 className="v3-h2" data-move="lines">Посёлок <em>«{e.name}»</em></h2>
                    <p className="v4-dom__where">
                      {[e.kind || 'Коттеджный посёлок', e.place].filter(Boolean).join(' · ')}
                      {e.tagline ? ` — ${e.tagline}` : ''}
                    </p>
                    {e.description && <p className="v4-estate-desc">{e.description}</p>}
                  </div>
                </div>
                <div className="v4-estate-facts">
                  {facts.map((f) => (
                    <div className="v4-estate-fact" key={f.l}>
                      <b>{f.v}</b>
                      <span>{f.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Для остальных посёлков — продающий Split Hero (паспорт слева + 2K-фото / 3D-генплан / промо справа) */}
            <section className="v4-estate-hero">
              <span className="v4-ghost" aria-hidden>{e.name.toLowerCase()}</span>
              <div className="v3-wrap">
                <nav className="v4-dom__crumbs" aria-label="Навигация">
                  <a href="/v4">Главная</a>
                  <span aria-hidden>/</span>
                  <a href="/v4/poselki">Посёлки</a>
                  <span aria-hidden>/</span>
                  <span>{e.name}</span>
                </nav>

                {e.status === 'planned' ? (
                  <div className="v4-promo-banner" style={{ marginBottom: 20 }}>
                    <div>
                      <span className="v4-promo-banner__kicker">{NOVOVELICHKOVSKAYA_PROMO.kicker}</span>
                      <h1 className="v4-promo-banner__price" style={{ marginTop: 14 }}>
                        {e.name} · {NOVOVELICHKOVSKAYA_PROMO.price}
                      </h1>
                      <p className="v4-promo-banner__sub">{NOVOVELICHKOVSKAYA_PROMO.headline}</p>
                      <p className="v4-promo-banner__lead">{NOVOVELICHKOVSKAYA_PROMO.lead}</p>
                      <ul className="v4-promo-banner__list">
                        {NOVOVELICHKOVSKAYA_PROMO.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <p style={{ margin: '0 0 16px', fontSize: 13.5, color: 'rgba(255,255,255,0.85)' }}>
                        {NOVOVELICHKOVSKAYA_PROMO.ctaNote}
                      </p>
                      <div className="v4-promo-banner__btns">
                        <a className="v4-promo-banner__btn-light" href="#evf-form">
                          Оставить заявку в лист ожидания →
                        </a>
                        <a className="v4-promo-banner__btn-ghost" href="/v4/doma">
                          Смотреть готовые дома в других локациях
                        </a>
                      </div>
                    </div>
                    <div className="v4-promo-banner__visual">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={splitVisualSrc} alt={meta?.coverAlt ?? e.name} />
                      <span className="v4-promo-banner__caption">{splitVisualCap}</span>
                    </div>
                  </div>
                ) : (
                  <div className="v4-estate-split">
                    <div className="v4-estate-top__text">
                      <span className={`v3-status${e.status !== 'selling' ? ' v3-status--off' : ''}`}>
                        <i />
                        {estateSale(v)}
                      </span>
                      <h1 className="v4-dom-h1" style={{ marginTop: 10 }}>{e.name}</h1>
                      <p className="v4-dom__where">
                        {[e.kind || 'Коттеджный посёлок', e.place].filter(Boolean).join(' · ')}
                        {e.tagline ? ` — ${e.tagline}` : ''}
                      </p>
                      {e.description && <p className="v4-estate-desc">{e.description}</p>}

                      <div className="v4-pik-bar" style={{ marginTop: 18 }}>
                        {free.length === 1 ? (
                          <a className="v4-pik-btn v4-pik-btn--accent" href={`/v4/dom/${free[0].code}`}>
                            <span>Открыть готовый дом →</span>
                          </a>
                        ) : estateTypes.length > 0 ? (
                          <a className="v4-pik-btn v4-pik-btn--accent" href="#tipy-poselka">
                            <span>Типы домов ({estateTypes.length}) ↓</span>
                          </a>
                        ) : null}
                        {hasInfo && (
                          <a className="v4-pik-btn" href="#o-poselke">
                            <span>Инфраструктура</span>
                          </a>
                        )}
                        {free.length > 1 && (
                          <a className="v4-pik-btn" href="#doma">
                            <span>Дома списком ({free.length})</span>
                          </a>
                        )}
                        {map && (
                          <a className="v4-pik-btn v4-pik-btn--map" href={map} target="_blank" rel="noreferrer">
                            <span>Яндекс Карты</span>
                            <i className="v4-pik-mapdot" aria-hidden />
                          </a>
                        )}
                        <a className="v4-pik-btn" href="#evf-form">
                          <span>Записаться на показ</span>
                        </a>
                      </div>
                    </div>

                    <div className={`v4-estate-visual${e.slug === 'yuzhnyy-veter' ? ' v4-estate-visual--square' : ''}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={splitVisualSrc} alt={meta?.coverAlt ?? `Вид посёлка «${e.name}»`} />
                      {splitVisualCap && (
                        <div className="v4-estate-visual__cap">
                          <span>{splitVisualCap}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="v4-estate-facts">
                  {facts.map((f) => (
                    <div className="v4-estate-fact" key={f.l}>
                      <b>{f.v}</b>
                      <span>{f.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {hasGenplan && (
              <section className="v3-sec v3-sec--mist v4-sec v4-estate-genplan" id="genplan">
                <span className="v4-ghost" aria-hidden>генплан</span>
                <div className="v3-wrap v4-head" style={{ marginBottom: 20 }}>
                  <p className="v4-num"><b>01</b> / Генплан</p>
                  <h2 className="v3-h2" data-move="lines">Генплан посёлка <em>«{e.name}»</em></h2>
                  <p className="v3-lead" data-move="up">
                    Наведите на участок, чтобы увидеть площадь и стоимость, или нажмите, чтобы открыть дом.
                  </p>
                </div>
                <div className="v3-wrap">
                  <PlotPicker estates={plot} />
                </div>
              </section>
            )}
          </>
        )}

        {/* 3. Всё о посёлке: фото-инфраструктура / живой отзыв + окружение в минутах + коммуникации */}
        {hasInfo && (
          <section className="v3-sec v4-sec v4-estate-about" id="o-poselke">
            <div className="v3-wrap v4-head" style={{ marginBottom: 20 }}>
              <p className="v4-num"><b>{hasGenplan ? '02' : '01'}</b> / Инфраструктура и среда</p>
              <h2 className="v3-h2" data-move="lines">Жизнь вокруг <em>посёлка</em></h2>
            </div>

            <div className="v3-wrap">
              {/* Для Козета: 2 живых кадра масштаба посёлка и обжитой улицы без цифр числа домов */}
              {meta?.streetGallery && meta.streetGallery.length > 0 && (
                <div className="v4-street-duo">
                  {meta.streetGallery.map((item) => (
                    <article key={item.src} className="v4-infra-card" data-move="up">
                      <div className="v4-infra-card__media">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.src} alt={item.alt} loading="lazy" />
                      </div>
                      <div className="v4-infra-card__body">
                        <span className="v4-infra-card__badge">{item.badge}</span>
                        <h3>{item.title}</h3>
                        <p>{item.note}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Для Новой Адыгеи: реальные фото Гимназии «Лидер», МЕГИ, Клиники и Краснодара */}
              {meta?.infraCards && meta.infraCards.length > 0 && (
                <div className="v4-infra-gallery">
                  {meta.infraCards.map((card) => (
                    <article
                      key={card.title}
                      className={`v4-infra-card${card.featured ? ' v4-infra-card--featured' : ''}`}
                      data-move="up"
                    >
                      <div className="v4-infra-card__media">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={card.image} alt={card.alt} loading="lazy" />
                        <span className="v4-infra-card__time">{card.time}</span>
                      </div>
                      <div className="v4-infra-card__body">
                        {card.badge && <span className="v4-infra-card__badge">{card.badge}</span>}
                        <h3>{card.title}</h3>
                        <p>{card.note}</p>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Для Динской: аэросъёмка улицы + живой видеоотзыв новосёлов без субтитров */}
              {meta?.reviewVideo && (
                <div className="v4-estate-story-row">
                  <article className="v4-estate-street" data-move="up">
                    <div className="v4-estate-street__img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={meta.cover} alt={meta.coverAlt} loading="lazy" />
                    </div>
                    <div className="v4-estate-street__body">
                      <span className="v4-infra-card__badge">Готовые улицы · станица Динская</span>
                      <h3>Река Кочеты, единая кирпичная застройка и соседи рядом</h3>
                      <p>
                        На севере станицы Динской формируется цельный жилой квартал: ровные выезды, парковки у домов,
                        пляж с лодочной станцией и парк «Комсомольский» в 6 минутах езды.
                      </p>
                    </div>
                  </article>

                  <article className="v4-review-card" data-move="up">
                    <div className="v4-review-card__video">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={meta.reviewVideo.poster}
                        aria-label={meta.reviewVideo.title}
                      >
                        <source src={meta.reviewVideo.src} type="video/mp4" />
                      </video>
                    </div>
                    <div className="v4-review-card__copy">
                      <span className="v4-infra-card__badge">Живой отзыв</span>
                      <h3>{meta.reviewVideo.title}</h3>
                      <p>{meta.reviewVideo.caption}</p>
                      <ul className="v4-review-card__list">
                        <li>Вручение ключей и живой осмотр улицы</li>
                        <li>Фактическая предчистовая отделка White Box</li>
                        <li>Электрика, разводка отопления и панорамные окна</li>
                      </ul>
                    </div>
                  </article>
                </div>
              )}

              <div className="v4-estate-info">
                {((e.nearby ?? []).length > 0 || e.address || map) && (
                  <div className="v4-estate-box" data-move="up">
                    <p className="v4-num">Локация и окружение</p>
                    <h3>Что рядом в минутах</h3>
                    {e.address && <p className="v4-estate-addr">{[e.address, e.district].filter(Boolean).join(' · ')}</p>}
                    {(e.nearby ?? []).length > 0 && (
                      <ul className="v4-near">
                        {e.nearby!.map((n) => (
                          <li key={n.label}>
                            <span>{n.label}</span>
                            <b>{n.value}</b>
                          </li>
                        ))}
                      </ul>
                    )}
                    {map && (
                      <a className="v4-types__all" href={map} target="_blank" rel="noreferrer" style={{ marginTop: 14 }}>
                        Открыть точку на Яндекс Картах →
                      </a>
                    )}
                  </div>
                )}

                {engineeringItems.length > 0 && (
                  <div className="v4-estate-box" data-move="up">
                    <p className="v4-num">Инженерия и среда</p>
                    <h3>Коммуникации и благоустройство</h3>
                    <ul className="v4-chips-list">
                      {engineeringItems.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 4. Типы домов в этом посёлке — визуальный список с фото, планировкой и прямым выходом в карточку */}
        {estateTypes.length > 0 && (
          <section className="v3-sec v3-sec--linen v4-sec" id="tipy-poselka">
            <span className="v4-ghost" aria-hidden>типы домов</span>
            <div className="v3-wrap v4-head" style={{ marginBottom: 22 }}>
              <p className="v4-num"><b>03</b> / Проекты в посёлке</p>
              <h2 className="v3-h2" data-move="lines">Типы домов <em>в «{e.name}»</em></h2>
              <p className="v3-lead" data-move="up">
                В этом посёлке представлено {estateTypes.length} {plural(estateTypes.length, 'типовой проект', 'типовых проекта', 'типовых проектов')}. Сравните архитектуру, планировку и бюджет.
              </p>
            </div>
            <div className="v3-wrap v4-estate-types">
              {estateTypes.map((t) => {
                const storeyLabel =
                  t.storeys === 2 ? '2 этажа' : t.mansard ? `с мансардой (+${formatArea(t.mansard)} м²)` : '1 этаж'
                const specs = [
                  t.area ? `${formatArea(t.area)} м²` : null,
                  t.bedrooms ? `${t.bedrooms} ${plural(t.bedrooms, 'спальня', 'спальни', 'спален')}` : null,
                  storeyLabel,
                  t.minPlot ? `уч. от ${String(t.minPlot).replace('.', ',')} сот.` : null,
                ]
                  .filter(Boolean)
                  .join(' · ')
                return (
                  <article key={t.slug} className="v4-etype-card" data-move="up">
                    <figure className="v4-etype-card__photo">
                      {t.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={t.photo} alt={`Проект «${t.name}»`} loading="lazy" />
                      ) : (
                        <span className="v3-card__noimg">Фото скоро</span>
                      )}
                      <figcaption>{t.slug === 'tip-12' ? 'Визуализация проекта' : 'Изображение проекта'}</figcaption>
                    </figure>

                    <div className="v4-etype-card__plan">
                      {t.plan ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={t.plan} alt={`Планировка «${t.name}»`} loading="lazy" />
                      ) : (
                        <span className="v3-card__noimg">Планировка скоро</span>
                      )}
                    </div>

                    <div className="v4-etype-card__info">
                      <div className="v4-etype-card__head">
                        <h3>{t.name}</h3>
                        {t.freeInEstate > 0 ? (
                          <span className="v3-status">
                            <i />
                            {t.freeInEstate} в продаже в «{e.name}»
                          </span>
                        ) : (
                          <span className="v3-status v3-status--off">
                            <i />
                            {hideHomeCount ? 'Все дома проданы' : `все ${t.totalInEstate} проданы в посёлке`}
                          </span>
                        )}
                      </div>
                      {specs && <p className="v4-ts__specs">{specs}</p>}
                      <p className="v4-etype-card__price">
                        {t.minPrice ? `от ${formatMillions(t.minPrice)}` : 'Все варианты в этом посёлке проданы'}
                      </p>
                      <p className="v4-etype-card__note">
                        {t.freeInEstate > 0
                          ? `В «${e.name}» ${t.freeInEstate} ${plural(t.freeInEstate, 'свободный дом', 'свободных дома', 'свободных домов')} этого типа${hideHomeCount ? '.' : ` (всего по проекту в посёлке — ${t.totalInEstate}).`}`
                          : 'Вы можете посмотреть планировку проекта и выбрать такой же тип дома в другом нашем посёлке.'}
                      </p>
                      <div className="v4-etype-card__btns">
                        <a className="v4-pik-btn v4-pik-btn--accent" href={t.targetHref}>
                          <span>{t.freeInEstate > 0 ? 'Смотреть дом →' : 'Смотреть вариант →'}</span>
                        </a>
                        <a className="v4-pik-btn" href={`${t.targetHref}#plan`}>
                          <span>Планировка и детали →</span>
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* 5. Свободные дома в посёлке (или перелив в 3 готовых дома для заселённых Козета и Калины) */}
        {free.length > 1 && (
          <section className="v3-sec v4-sec" id="doma">
            <div className="v3-wrap v4-head" style={{ marginBottom: 18 }}>
              <p className="v4-num"><b>04</b> / Дома списком</p>
              <h2 className="v3-h2" data-move="lines">
                {`${free.length} ${plural(free.length, 'дом', 'дома', 'домов')}`} <em>в «{e.name}»</em>
              </h2>
            </div>
            <div className="v3-wrap">
              <HousePicker houses={pick} catalogHref="/v4/doma" grid typeFilter />
            </div>
          </section>
        )}

        {altFreePicks.length > 0 && (
          <section className="v3-sec v4-sec" id="pohozhie-v-prodazhe">
            <div className="v3-wrap v4-poselki-head">
              <div>
                <p className="v4-num"><b>04</b> / В продаже прямо сейчас</p>
                <h2 className="v3-h2" data-move="lines">Похожие готовые дома <em>в Динской и Новой Адыгее</em></h2>
              </div>
              <a className="v4-pik-btn" href="/v4/doma">
                <span>Весь каталог домов →</span>
              </a>
            </div>
            <div className="v3-wrap v4-alt-estates-grid">
              {altFreePicks.map((h) => (
                <a key={h.code} href={h.href} className="v4-ecard" data-move="up">
                  <div className="v4-ecard__media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={h.photo ?? '/v4/houses/v6/tip-5/tip-5--01-facade.webp'} alt={h.title} loading="lazy" />
                    <div className="v4-ecard__overlay">
                      <span className="v3-status">
                        <i />
                        В продаже
                      </span>
                      <span className="v4-ecard__price-pill">{formatMillions(h.price)}</span>
                    </div>
                  </div>
                  <div className="v4-ecard__body">
                    <span className="v4-ecard__place">
                      {h.estate}
                      {h.plot ? ` · ${h.plot}` : ''}
                    </span>
                    <h3 className="v4-ecard__title">{h.title.split(',')[0]} · {formatArea(h.area)} м²</h3>
                    <div className="v4-ecard__foot">
                      <span className="v4-pik-btn v4-pik-btn--accent">
                        <span>Открыть дом →</span>
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        <V4Final
          company={company}
          context={`Посёлок v4: ${e.name}`}
          lead={
            e.status === 'planned'
              ? 'Оставьте заявку в закрытый лист ожидания по станице Нововеличковской — пришлём планировки и цены на старте продаж.'
              : `Покажем посёлок «${e.name}» вживую или по видеосвязи. Ответим про документы и ипотеку.`
          }
          bg={v4img('И4')?.src ?? '/design/hero-morning.webp'}
        />
        <V4Footer since={company.since} phone={company.phone} />
      </MotionRoot>
      <StickyCta phone={company.phone} />
    </div>
  )
}
