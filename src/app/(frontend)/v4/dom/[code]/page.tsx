import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { LeadForm } from '@/components/LeadForm'
import { PlanRender } from '@/components/PlanRender'
import { getCompany, getHouse, getHouses, img } from '@/lib/data'
import { STATUS_LABEL, annuity, plural, formatArea, formatMillions, formatPrice } from '@/lib/format'
import { JsonLd, breadcrumbsLd, houseLd } from '@/lib/seo'
import { mainHref } from '@/lib/site'
import { cleanPhotoUrl, houseView, roomsView } from '@/lib/view'
import { HouseDetailGallery } from '@/v4/HouseDetailGallery'
import { HouseLifestyle } from '@/v4/HouseLifestyle'
import { HousePlanJump } from '@/v4/HousePlanJump'
import { fallbackHouseFrames, resolveHouseFrames } from '@/v4/housePhotography'
import { resolveHousePlan } from '@/v4/housePlans'
import { projectHouses } from '@/v4/houseRouting'
import { Mortgage } from '@/v4/Mortgage'
import { V4Bar, V4Footer, telOf } from '@/v4/Shell'
import { SLIDE_CODE, v4img } from '@/v4/images'
import '@/v3/v3.css'
import '@/v4/v4.css'
import '@/v4/HouseDetail.css'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ code: string }> }

const ESTATE_AERIAL_BY_SLUG: Record<string, string> = {
  dinskaya: '/v4/estates/v6/dinskaya.webp',
  'krasnaya-39': '/v4/estates/v6/krasnaya-39.webp',
  'druzhby-43': '/v4/estates/v6/druzhby-43.webp',
  'yuzhnyy-veter': '/v4/estates/v6/yuzhnyy-veter.webp',
  kalina: '/v4/estates/v6/kalina.webp',
}

const estateLocationNote = (slug: string, name: string) =>
  slug === 'yuzhnyy-veter' ? 'Жилой заселённый посёлок · аул Козет' : name

const CENTRAL_WATER_SLUGS = new Set(['krasnaya-39', 'druzhby-43', 'yuzhnyy-veter', 'kalina'])

function includedItems(estateSlug: string) {
  return [
    'Готовый дом и участок ИЖС в собственности',
    'White Box: электрокотёл, разводка и штукатурка по маякам',
    'Забор по периметру, ворота и двор в тротуарной плитке',
    CENTRAL_WATER_SLUGS.has(estateSlug)
      ? 'Свет 15 кВт, центральная вода, септик и газ по меже'
      : 'Свет 15 кВт, своя скважина, септик и газ по меже',
  ]
}

const BUILD_PILLARS = [
  { label: 'Стены 370 мм', text: 'Газоблок + утеплитель + баварский или винный кирпич' },
  { label: 'Фундамент и кровля', text: 'Монолитная лента с ростверком, утепление перекрытия 200 мм' },
  { label: 'Предчистовая White Box', text: 'Электрический котёл, радиаторы, тёплый пол и стяжка' },
  { label: 'ИЖС и гарантия 5 лет', text: 'Прямая продажа от застройщика, подходит под семейную 6%' },
]

function estateHighlights(slug: string, utilities: string[]) {
  if (slug === 'krasnaya-39') {
    return [
      '5 минут пешком до ТЦ «МЕГА Адыгея» и Лемана Про',
      'Рядом Гимназия «Лидер», школа №19 и детские сады',
      '15 минут на авто до центра Краснодара',
      'Центральная вода, свет 15 кВт, газ по меже',
    ]
  }
  if (slug === 'druzhby-43') {
    return [
      'Новая Адыгея · семейная тихая улица в 3 мин от Красной 39',
      'Рядом Гимназия «Лидер» и ТЦ «МЕГА Адыгея»',
      '15 минут до центра Краснодара и Кубанской набережной',
      'Центральная вода, свет 15 кВт, септик 9 м³ и газ по меже',
    ]
  }
  if (slug === 'dinskaya') {
    return [
      'Север станицы Динской у берега реки',
      'Единая застройка: 36 участков без самостроя',
      'Школы, детсады и поликлиника станицы рядом',
      '40 минут до центра Краснодара без пробок',
    ]
  }
  return utilities.length
    ? utilities.slice(0, 4)
    : ['Готовая улица и асфальтированный подъезд', 'Школы, детсады и магазины рядом', 'Собственный участок ИЖС с забором и воротами', 'Прямая сделка без комиссий и посредников']
}

function cleanSinglePlotAddress(rawTitle: string, estateName: string, plotNo: number | null | undefined) {
  const [typePart, ...rest] = rawTitle.split(', ')
  const street = rest
    .join(', ')
    .replace(/,?\s*уч\.?\s*\d+\s*[–-]\s*\d+/gi, '')
    .replace(/,?\s*уч\.?\s*\d+(?:\s*,\s*\d+)+/gi, '')
    .replace(/,?\s*\d+\s*[–-]\s*\d+$/g, '')
    .replace(/^уч\.\s*/i, '')
    .trim()
  const parts = [typePart]
  if (street && !/^\d+$/.test(street)) parts.push(street)
  if (plotNo != null) parts.push(`участок № ${plotNo}`)
  else if (/^\d+$/.test(street)) parts.push(`участок № ${street}`)
  return {
    typePart,
    line: [estateName !== 'Динская' ? estateName : 'ст. Динская', ...parts.slice(1)].filter(Boolean).join(' · '),
    fullAddress: parts.join(' · '),
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const house = await getHouse((await params).code)
  if (!house) return {}
  const h = houseView(house)
  const clean = cleanSinglePlotAddress(h.title, h.estateName, h.plotNo)
  return {
    title: { absolute: `${clean.typePart} · ${h.estateName}${h.plotNo != null ? ` · уч. ${h.plotNo}` : ''} · ${formatMillions(h.price)} — Хороший дом` },
    description: `${clean.typePart}, ${formatArea(h.area)} м²${h.plot ? `, участок ${h.plot}` : ''}. ${clean.line}. ${STATUS_LABEL[h.status]}.`,
    robots: { index: false, follow: false },
    alternates: { canonical: h.href },
  }
}

export default async function HouseDetail({ params }: Props) {
  const house = await getHouse((await params).code)
  if (!house || typeof house.estate !== 'object') notFound()
  const estate = house.estate
  const region = typeof estate.region === 'object' ? estate.region : null
  const project = typeof house.project === 'object' ? house.project : null
  const h = houseView(house)
  const [company, allHouses] = await Promise.all([getCompany(), getHouses()])
  const freeHouses = allHouses.filter((other) => other.status === 'free')
  const sameProjectHouses = project ? projectHouses(project, allHouses) : []
  const related = freeHouses.filter((other) => other.code !== h.code).sort((a, b) => Math.abs(a.price - h.price) - Math.abs(b.price - h.price)).slice(0, 3)
  const typeName = project?.name || h.title.split(',')[0]
  const cleanAddr = cleanSinglePlotAddress(h.title, estate.name, h.plotNo)
  const known = resolveHouseFrames(house, project)
  const planAsset = resolveHousePlan(house, project)
  const photo = h.photo || cleanPhotoUrl(img(project?.photo, 'wide'))
  const projectFrame = project?.slug === 'tip-5' ? '/v4/houses/v6/tip-5/tip-5--01-facade.webp' : v4img(SLIDE_CODE[project?.slug ?? ''])?.src
  const allKnown = known.length ? known : fallbackHouseFrames(typeName, photo, projectFrame)
  const lifestyleFrames = allKnown.filter((f) => f.role === 'lifestyle')
  const exteriorFrames = allKnown.filter((f) => f.role !== 'lifestyle')
  const isEditorial = exteriorFrames.length >= 2 && exteriorFrames.every((f) => f.role === 'exterior')
  const renderSrc = planAsset.plan3d ?? null
  const planSrc = planAsset.plan2d ?? h.plan ?? (project ? img(project.plan, 'wide') : null)
  const rooms = planAsset.plan3d && planAsset.rooms?.length ? planAsset.rooms : (renderSrc && project ? roomsView(project) : [])
  const planFrames = [
    ...(renderSrc ? [{ src: renderSrc, caption: `Объёмная планировка · ${cleanAddr.typePart} (мебель — для примера)`, alt: `Объёмная планировка «${cleanAddr.typePart}»`, plan: true }] : []),
    ...(planSrc ? [{ src: planSrc, caption: `Чертёж планировки · ${cleanAddr.typePart}`, alt: `Планировка «${cleanAddr.typePart}»`, plan: true }] : []),
  ]
  const gallery = isEditorial ? exteriorFrames : [...exteriorFrames, ...planFrames]
  const tel = telOf(company.phone)
  const { rate, years, minDown, limit } = company.family ?? {}
  const family = rate != null && years && minDown != null && limit ? { rate, years, minDown, limit } : null
  const canVisit = h.status === 'free'
  const needDown = family && h.price ? Math.max(family.minDown, Math.ceil(((h.price - family.limit) / h.price) * 100)) : 20
  const monthlyPay = family && h.price && canVisit
    ? Math.round(annuity(h.price * (1 - needDown / 100), family.rate, family.years))
    : null
  const cta = canVisit ? 'Записаться на показ' : 'Подобрать похожий дом'
  const estateMedia =
    ESTATE_AERIAL_BY_SLUG[estate.slug] ??
    (isEditorial
      ? (exteriorFrames[2]?.src ?? exteriorFrames[0]?.src ?? img(estate.cover, 'wide'))
      : (img(estate.cover, 'wide') ?? exteriorFrames[0]?.src))
  const highlights = estateHighlights(estate.slug, estate.utilities ?? [])
  const facts = [
    { label: 'Площадь дома', value: `${formatArea(h.area)} м²` },
    ...(h.plot ? [{ label: 'Участок', value: h.plot }] : []),
    ...(h.bedrooms ? [{ label: 'Спальни', value: String(h.bedrooms) }] : []),
    { label: 'Отделка', value: 'Предчистовая' },
  ]
  const context = `${canVisit ? 'Показ дома' : 'Подбор похожего дома'}: ${h.title}, ${estate.name}`

  return (
    <div className="v3 v4 hd-page">
      {region && <JsonLd data={houseLd(h, estate, region, company.legalName || company.name)} />}
      <JsonLd data={breadcrumbsLd([{ name: 'Главная', url: mainHref('/v4') }, { name: 'Дома в продаже', url: mainHref('/v4/doma') }, { name: h.title, url: mainHref(`/v4/dom/${h.code}`) }])} />
      <V4Bar phone={company.phone} always />
      <main className="hd-wrap">
        <nav className="hd-path" aria-label="Навигация по каталогу">
          <a href="/v4/doma?view=houses">← Дома в продаже</a><span aria-hidden>/</span><a href={`/v4/poselok/${estate.slug}`}>{estate.name}</a>
        </nav>
        <div className="hd-spread">
          <div className="hd-identity">
            <p className="hd-status" data-status={h.status}><i />{STATUS_LABEL[h.status]}</p>
            <h1>{cleanAddr.typePart} <span className="hd-h1-area">· {formatArea(h.area)} м²</span></h1>
            <p className="hd-address">{cleanAddr.line}</p>
          </div>
          {gallery.length > 0 && <HouseDetailGallery frames={gallery} editorial={isEditorial} />}
          <div className="hd-offer">
            <div className="hd-price-head">
              <p className="hd-price">{formatPrice(h.price)}</p>
              <p className="hd-price-note">Стоимость дома с участком ИЖС</p>
              {monthlyPay !== null && (
                <a className="hd-mort-pill" href="#ipoteka">
                  Семейная ипотека {family?.rate}% · от <b>{monthlyPay.toLocaleString('ru-RU')} ₽/мес</b>
                </a>
              )}
            </div>
            <dl className="hd-metrics">{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
            <a className="hd-visit" href="#evf-form">{cta}<span aria-hidden>↗</span></a>
            <div className="hd-offer-links">
              {(renderSrc || planSrc) && <HousePlanJump code={h.code} />}
              {family && canVisit && <a className="hd-finance" href="#ipoteka">Рассчитать ипотеку <span aria-hidden>↓</span></a>}
            </div>
            <div className="hd-deal-included">
              <p className="hd-deal-included__title">Уже включено в цену</p>
              <ul>
                {includedItems(estate.slug).map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            {(company.phone || company.telegram) && (
              <div className="hd-deal-direct">
                <span>Вопросы по участку?</span>
                <div>
                  {company.phone && tel && <a href={`tel:${tel}`}>{company.phone}</a>}
                  {company.telegram && <a href={company.telegram} target="_blank" rel="noreferrer">Telegram ↗</a>}
                </div>
              </div>
            )}
          </div>
        </div>
        {sameProjectHouses.length > 1 && (
          <section className="hd-plots" aria-label="Другие участки этого проекта">
            <div className="hd-plots-head">
              <h2>Этот проект на других участках</h2>
              <span>{sameProjectHouses.length} {plural(sameProjectHouses.length, 'вариант', 'варианта', 'вариантов')}</span>
            </div>
            <div className="hd-plots-strip">
              {sameProjectHouses.map((item) => {
                const v = houseView(item)
                const isCurrent = v.code === h.code
                const plotLabel = v.plotNo != null ? `уч. № ${v.plotNo}` : cleanSinglePlotAddress(v.title, v.estateName, v.plotNo).fullAddress
                const statusText = v.status === 'free' ? formatMillions(v.price) : STATUS_LABEL[v.status]
                if (isCurrent) {
                  return (
                    <span key={v.code} className="hd-plot-chip is-current" aria-current="page" data-status={v.status}>
                      <i aria-hidden />
                      <b>{v.estateName} · {plotLabel}</b>
                      <span>{[v.plot, statusText].filter(Boolean).join(' · ')}</span>
                    </span>
                  )
                }
                return (
                  <a key={v.code} className="hd-plot-chip" href={`/v4/dom/${v.code}`} data-status={v.status}>
                    <i aria-hidden />
                    <b>{v.estateName} · {plotLabel}</b>
                    <span>{[v.plot, statusText].filter(Boolean).join(' · ')}</span>
                  </a>
                )
              })}
            </div>
          </section>
        )}
        {(renderSrc || planSrc || h.features.length > 0) && <section className="hd-section hd-layout" id="plan">
          <div className="hd-section-copy">
            <h2>Внутри дома</h2>
            <dl className="hd-spec">
              <div><dt>Площадь</dt><dd>{formatArea(h.area)} м²</dd></div>
              {Boolean(h.mansard) && <div><dt>Мансарда</dt><dd>{formatArea(h.mansard!)} м²</dd></div>}
              {Boolean(h.bedrooms) && <div><dt>Спальни</dt><dd>{h.bedrooms}</dd></div>}
              {Boolean(h.bathrooms) && <div><dt>Санузлы</dt><dd>{h.bathrooms}</dd></div>}
              <div><dt>Отделка</dt><dd>Предчистовая (White Box)</dd></div>
              <div><dt>Стены</dt><dd>370 мм (блок + утеплитель + кирпич)</dd></div>
              {estate.utilities?.length ? <div><dt>Коммуникации</dt><dd>{estate.utilities.join(' · ')}</dd></div> : null}
            </dl>
            {h.features.length > 0 && <p className="hd-features">{h.features.join(' · ')}</p>}
            <div className="hd-build-block">
              <p className="hd-build-title">Как мы строим этот дом</p>
              <div className="hd-build-grid">
                {BUILD_PILLARS.map((b) => (
                  <div key={b.label} className="hd-build-card">
                    <b>{b.label}</b>
                    <span>{b.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {renderSrc ? (
            <div className="hd-plan-3d">
              <PlanRender render={renderSrc} plan={planSrc ?? undefined} rooms={rooms} alt={`Планировка дома «${cleanAddr.typePart}»`} />
            </div>
          ) : planSrc ? (
            <figure className="hd-plan">
              <a href={planSrc} target="_blank" rel="noreferrer" aria-label="Открыть планировку в полном размере">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={planSrc} loading="lazy" alt={`Планировка дома «${h.title}»`} />
              </a>
              <figcaption>Планировка · {cleanAddr.typePart}<span><a href={planSrc} download>Скачать планировку ↓</a> · <a href={planSrc} target="_blank" rel="noreferrer">Развернуть ↗</a></span></figcaption>
            </figure>
          ) : null}
        </section>}
        {lifestyleFrames.length > 0 && <HouseLifestyle frames={lifestyleFrames} typeName={cleanAddr.typePart} />}
        <section className="hd-section hd-estate" aria-label={`О посёлке ${estate.name}`}>
          <div className="hd-estate-copy">
            <span className="hd-lifestyle-eyebrow">Локация · {estate.place || estate.district || estate.name}</span>
            <h2>Посёлок «{estate.name}»</h2>
            {(estate.tagline || estate.description) && (
              <p className="hd-estate-lead">{estate.description || estate.tagline}</p>
            )}
            <ul className="hd-estate-list">
              {highlights.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <a className="hd-estate-cta" href={`/v4/poselok/${estate.slug}`}>
              Смотреть посёлок и окружение <span aria-hidden>→</span>
            </a>
          </div>
          {estateMedia && (
            <div className="hd-estate-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={estateMedia} alt={`Улица и окружение — ${estate.name}`} loading="lazy" />
              <span className="hd-estate-tag">{estateLocationNote(estate.slug, estate.address || estate.place || estate.name)}</span>
            </div>
          )}
        </section>
        {family && canVisit && <section className="hd-section hd-mortgage" id="ipoteka">
          <h2>Ипотека на этот дом</h2>
          <Mortgage houses={[{ code: h.code, label: h.title, price: h.price }]} family={family} />
        </section>}
        <section className="hd-book" id="evf-form" aria-labelledby="hd-book-title">
          <div className="hd-book-copy">
            <span className="hd-book-eyebrow"><i aria-hidden />Экскурсия по посёлку</span>
            <h2 id="hd-book-title">{canVisit ? <>Посмотреть дом <em>вживую</em></> : <>Подберём похожий <em>готовый дом</em></>}</h2>
            <p>{canVisit ? 'Оставьте телефон — менеджер встретит вас в посёлке в удобное время, откроет этот дом и покажет улицу.' : 'Менеджер подберёт свободные готовые дома с похожей планировкой и бюджетом.'}</p>
            <ul className="hd-book-perks">
              <li>Покажем этот дом, участок, кирпичную кладку и соседние планировки</li>
              <li>Проверим выписки ИЖС, межевание и подключённые коммуникации</li>
              <li>Если вы в другом городе — проведём подробный видеотур онлайн</li>
            </ul>
            <div className="hd-book-house">
              <div className="hd-book-house-main">
                {exteriorFrames[0] && <Image src={exteriorFrames[0].src} width={78} height={58} unoptimized alt="" />}
                <div><b>{cleanAddr.typePart} · {cleanAddr.line}</b><span>{formatMillions(h.price)} · дом с участком</span></div>
              </div>
              {company.phone && <a className="hd-book-tel" href={tel ? `tel:${tel}` : undefined}>{company.phone}</a>}
            </div>
          </div>
          <div className="hd-form">
            <p className="hd-form-title">Записаться на показ или видеотур</p>
            <LeadForm light cta={cta} target={{ interest: 'buy', house: h.code, estate: estate.slug, region: h.regionSlug, context, phone: company.phone }} />
            <p className="hd-form-trust">Перезвоним в рабочее время без навязчивых звонков · согласуем удобный день</p>
          </div>
        </section>
        {related.length > 0 && <section className="hd-section hd-alternatives">
          <div className="hd-alternatives-head">
            <h2>Другие дома</h2>
            <a className="hd-finance" href="/v4/doma">Все дома в продаже →</a>
          </div>
          <div className="hd-alt-grid">
            {related.map((other) => {
              const v = houseView(other)
              const otherProj = typeof other.project === 'object' ? other.project : undefined
              const cleanV = cleanSinglePlotAddress(v.title, v.estateName, v.plotNo)
              const otherFrames = resolveHouseFrames(other, otherProj)
              const otherExt = otherFrames.filter((f) => f.role !== 'lifestyle')
              const frame = otherExt[0] ?? otherFrames[0]
              const hoverFrame = otherExt.find((f) => f.src !== frame?.src) ?? otherFrames.find((f) => f.src !== frame?.src)
              const cardImg = frame?.src ?? v.photoCard ?? v.photo
              const isRender = Boolean(other.isRender || otherProj?.isRender || /tip[-_]?12/i.test(v.code) || /тип\s*12/i.test(v.title))
              return (
                <a key={v.code} className="v3-card hd-alt-card" href={`/v4/dom/${v.code}`}>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {cardImg ? <img className="v4-card-img--primary" src={cardImg} alt={frame?.alt ?? cleanV.typePart} loading="lazy" /> : <span className="v3-card__noimg">Фото скоро</span>}
                    {hoverFrame && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img className="v4-card-img--hover" src={hoverFrame.src} alt="" aria-hidden decoding="async" />
                    )}
                    {hoverFrame && (
                      <span className="v4-angle-dots" aria-hidden><i /><i /></span>
                    )}
                    {isRender && <span className="hd-alt-render-tag">Визуализация проекта</span>}
                    {cardImg && <figcaption>{frame?.caption ?? 'Изображение проекта'}</figcaption>}
                  </figure>
                  <div className="v3-card__body">
                    <span className="v3-status"><i />Свободен</span>
                    <h3>{cleanV.typePart} · {formatArea(v.area)} м²</h3>
                    <p>{cleanV.line}</p>
                    <p>{[v.plot, v.bedrooms && `${v.bedrooms} ${plural(v.bedrooms, 'спальня', 'спальни', 'спален')}`].filter(Boolean).join(' · ')}</p>
                    <p className="v3-price">{formatMillions(v.price)}</p>
                  </div>
                </a>
              )
            })}
          </div>
        </section>}
      </main>
      <V4Footer since={company.since} phone={company.phone} />
    </div>
  )
}
