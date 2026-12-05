import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { LeadForm } from '@/components/LeadForm'
import { PlanRender } from '@/components/PlanRender'
import { getCompany, getHouse, getHouses, img } from '@/lib/data'
import { STATUS_LABEL, plural, formatArea, formatMillions, formatPrice } from '@/lib/format'
import { JsonLd, breadcrumbsLd, houseLd } from '@/lib/seo'
import { mainHref } from '@/lib/site'
import { cleanPhotoUrl, houseView, roomsView } from '@/lib/view'
import { HouseDetailGallery } from '@/v4/HouseDetailGallery'
import { fallbackHouseFrames, housePhotography } from '@/v4/housePhotography'
import { projectHouses } from '@/v4/houseRouting'
import { Mortgage } from '@/v4/Mortgage'
import { V4Bar, V4Footer, telOf } from '@/v4/Shell'
import { SLIDE_CODE, v4img } from '@/v4/images'
import '@/v3/v3.css'
import '@/v4/v4.css'
import '@/v4/HouseDetail.css'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ code: string }> }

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
  const location = estate.slug === 'dinskaya' ? 'Дом в Динской' : 'Кирпичный дом'
  const known = [...housePhotography(h.code, project?.slug)]
  const isType5 = Boolean(project?.slug?.startsWith('tip-5') || /tip5/i.test(h.code))
  const photo = h.photo || cleanPhotoUrl(img(project?.photo, 'wide'))
  const projectFrame = project?.slug === 'tip-5' ? '/v4/houses/type5-front.webp' : v4img(SLIDE_CODE[project?.slug ?? ''])?.src
  const slides = known.length ? known : fallbackHouseFrames(typeName, photo, projectFrame)
  const renderSrc = (isType5 ? v4img('П1')?.src : undefined) ?? (project ? img(project.render, 'wide') : null)
  const planSrc = h.plan || (project ? img(project.plan, 'wide') : null) || (isType5 ? '/design/plan-tip5-lines.webp' : null)
  const rooms = renderSrc && project ? roomsView(project) : []
  const planFrames = [
    ...(renderSrc ? [{ src: renderSrc, caption: `Объёмная планировка · ${cleanAddr.typePart} (мебель — для примера)`, alt: `Объёмная планировка «${cleanAddr.typePart}»`, plan: true }] : []),
    ...(planSrc ? [{ src: planSrc, caption: `Чертёж планировки · ${cleanAddr.typePart}`, alt: `Планировка «${cleanAddr.typePart}»`, plan: true }] : []),
  ]
  const gallery = [...slides, ...planFrames]
  const tel = telOf(company.phone)
  const { rate, years, minDown, limit } = company.family ?? {}
  const family = rate != null && years && minDown != null && limit ? { rate, years, minDown, limit } : null
  const canVisit = h.status === 'free'
  const cta = canVisit ? 'Записаться на показ' : 'Подобрать похожий дом'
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
            <h1>{location}</h1>
            <p className="hd-address">{cleanAddr.typePart} · {cleanAddr.line}</p>
          </div>
          {gallery.length > 0 && <HouseDetailGallery frames={gallery} />}
          <div className="hd-offer">
            <dl className="hd-metrics">{facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
            <p className="hd-price">{formatPrice(h.price)}</p>
            <p className="hd-price-note">Стоимость дома с участком</p>
            <a className="hd-visit" href="#evf-form">{cta}<span aria-hidden>↗</span></a>
            {family && canVisit && <a className="hd-finance" href="#ipoteka">Рассчитать ипотеку <span aria-hidden>↓</span></a>}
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
                {slides[0] && <Image src={slides[0].src} width={78} height={58} unoptimized alt="" />}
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
            <a className="hd-finance" href="/v4/doma?view=houses">Все дома в продаже →</a>
          </div>
          <div className="hd-alt-grid">
            {related.map((other) => {
              const v = houseView(other)
              const cleanV = cleanSinglePlotAddress(v.title, v.estateName, v.plotNo)
              const frame = housePhotography(v.code)[0]
              const cardImg = frame?.src ?? v.photoCard ?? v.photo
              const isRender = /tip[-_]?12/i.test(v.code) || /тип\s*12/i.test(v.title)
              return (
                <a key={v.code} className="v3-card hd-alt-card" href={`/v4/dom/${v.code}`}>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {cardImg ? <img src={cardImg} alt={frame?.alt ?? cleanV.typePart} loading="lazy" /> : <span className="v3-card__noimg">Фото скоро</span>}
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
