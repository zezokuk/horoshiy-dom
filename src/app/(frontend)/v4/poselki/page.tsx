import type { Metadata } from 'next'
import { getCompany, getEstates, getHouses, getProjects, plural } from '@/lib/data'
import { formatMillions } from '@/lib/format'
import { byEstateStatus, estateSale, estateView } from '@/lib/view'
import { MotionRoot } from '@/v3/motion/MotionRoot'
import { StickyCta } from '@/v3/home/StickyCta'
import { MapGenplanFlow, type FlowEstate } from '@/v4/MapGenplanFlow'
import { V4Bar, V4Final, V4Fonts, V4Footer, V4PageHead } from '@/v4/Shell'
import { V4Motion } from '@/v4/V4Motion'
import { v4img } from '@/v4/images'
import { NOVOVELICHKOVSKAYA_PROMO, VILLAGE_META } from '@/v4/villageData'
import '@/v3/v3.css'
import '@/v4/v4.css'
import '@/v4/villagePages.css'

/**
 * v4 · «Посёлки»:
 * 1) Интерактивная карта посёлков сверху с выходом в генплан Динской;
 * 2) Витрина «Открыты продажи» (Динская, Красная 39, Дружбы 43) с фото и таймингами окружения;
 * 3) Промо-баннер «Нововеличковская от 6,7 млн ₽» (закрытый лист ожидания);
 * 4) Отдельно «Козет» (3D-генплан) и «Калина» как обжитые локации без числа домов.
 */
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { absolute: 'Коттеджные посёлки на Юге России: Динская, Новая Адыгея, Козет — на карте и генплане · Хороший дом' },
  description: 'Собственные коттеджные посёлки «Хорошего дома» на карте и спутниковом генплане: что продаётся, цены, минуты до инфраструктуры.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/locations' },
}

export default async function V4Places() {
  const [company, estates, houses, projects] = await Promise.all([getCompany(), getEstates(), getHouses(), getProjects()])
  const views = byEstateStatus(estates.map((e) => estateView(e, houses)))
  const nearby = new Map(estates.map((e) => [String(e.slug), (e.nearby ?? []).map((x) => ({ label: x.label, value: x.value }))]))
  const estateOf = (h: (typeof houses)[number]) => (typeof h.estate === 'object' ? h.estate?.id : h.estate)
  const projectOf = (h: (typeof houses)[number]) => (typeof h.project === 'object' ? h.project?.id : h.project)

  const typesByEstate = new Map<number, string[]>()
  for (const h of houses) {
    const eid = estateOf(h)
    const pid = projectOf(h)
    const pName = projects.find((p) => p.id === pid)?.name
    if (eid && pName) {
      const list = typesByEstate.get(eid) ?? []
      if (!list.includes(pName)) list.push(pName)
      typesByEstate.set(eid, list)
    }
  }

  const flowEstates: FlowEstate[] = views
    .filter((c) => c.lat !== null && c.lng !== null)
    .map((c) => {
      const est = estates.find((x) => x.slug === c.slug)
      const hideCount = c.slug === 'yuzhnyy-veter' || c.slug === 'kalina'
      const tNames = (est ? typesByEstate.get(est.id) : undefined) ?? []
      tNames.sort((a, b) => (Number(a.match(/\d+/)?.[0]) || 99) - (Number(b.match(/\d+/)?.[0]) || 99))
      const freeMine = est ? houses.filter((h) => estateOf(h) === est.id && h.status === 'free') : []
      const single = c.status === 'selling' && c.free === 1 && c.slug !== 'dinskaya' && freeMine[0] ? freeMine[0] : undefined
      return {
        slug: c.slug,
        name: c.name,
        place: c.place,
        lat: c.lat!,
        lng: c.lng!,
        status: c.status,
        homes: hideCount ? null : c.homes,
        free: c.free,
        priceFrom: c.priceFrom,
        sale: `${estateSale(c)}${c.priceFrom && c.status === 'selling' ? ` · от ${formatMillions(c.priceFrom)}` : ''}`,
        href: `/v4/poselok/${c.slug}`,
        cover: VILLAGE_META[c.slug]?.cover ?? '/v4/houses/v6/tip-5/tip-5--01-facade.webp',
        types: tNames,
        nearby: nearby.get(c.slug) ?? [],
        singleHouse: single
          ? {
              code: single.code,
              title: single.title,
              area: single.area,
              plot: single.plot ?? null,
              price: single.price,
              href: `/v4/dom/${single.code}`,
            }
          : undefined,
      }
    })

  const sellingViews = views.filter((c) => c.status === 'selling')
  const plannedView = views.find((c) => c.status === 'planned')
  const livedViews = views.filter((c) => c.status === 'soldOut')

  return (
    <div className="v3 v4">
      <V4Fonts />
      <V4Bar phone={company.phone} always />
      <MotionRoot>
        <V4Motion />
        <V4PageHead
          eyebrow="Посёлки"
          ghost="Посёлки"
          title="Посёлки"
          em="и локации"
          lead="Динская, Новая Адыгея, Козет и скоро Нововеличковская. Посмотрите расположение на карте, изучите инфраструктуру и переходите сразу к проектам домов в выбранной локации."
        />

        <section className="v3-sec v4-sec" style={{ paddingTop: 12 }}>
          <div className="v3-wrap">
            <MapGenplanFlow estates={flowEstates} />
          </div>
        </section>

        {/* 1. Открыты продажи: Динская, Красная 39, Дружбы 43 */}
        <section className="v3-sec v4-sec v4-poselki-band" aria-labelledby="poselki-selling-h">
          <div className="v3-wrap">
            <div className="v4-poselki-head">
              <div>
                <p className="v4-num"><b>01</b> / Открыты продажи</p>
                <h2 id="poselki-selling-h" className="v3-h2" data-move="lines">
                  Посёлки с готовыми <em>домами</em>
                </h2>
              </div>
              <p className="v3-lead">
                Выберите локацию под свой ритм жизни: камерная Новая Адыгея в 5 минутах пешком от МЕГИ или семейный квартал у реки в Динской.
              </p>
            </div>

            <div className="v4-estate-showcase">
              {sellingViews.map((c) => {
                const est = estates.find((x) => x.slug === c.slug)
                const meta = VILLAGE_META[c.slug]
                const tNames = ((est ? typesByEstate.get(est.id) : undefined) ?? []).slice(0, 6)
                tNames.sort((a, b) => (Number(a.match(/\d+/)?.[0]) || 99) - (Number(b.match(/\d+/)?.[0]) || 99))
                const freeHouses = est ? houses.filter((h) => estateOf(h) === est.id && h.status === 'free').sort((a, b) => a.price - b.price) : []
                const directHouseHref = freeHouses.length === 1 ? `/v4/dom/${freeHouses[0].code}` : `/v4/poselok/${c.slug}#tipy-poselka`

                return (
                  <article key={c.slug} className="v4-ecard" data-move="up">
                    <a href={`/v4/poselok/${c.slug}`} className="v4-ecard__media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={meta?.cover ?? '/v4/estates/v6/dinskaya.webp'} alt={meta?.coverAlt ?? c.name} loading="lazy" />
                      <div className="v4-ecard__overlay">
                        <span className="v3-status">
                          <i />
                          {c.free > 0
                            ? `${c.free} ${plural(c.free, 'дом', 'дома', 'домов')} в продаже`
                            : estateSale(c)}
                        </span>
                        {c.priceFrom && <span className="v4-ecard__price-pill">от {formatMillions(c.priceFrom)}</span>}
                      </div>
                    </a>

                    <div className="v4-ecard__body">
                      <span className="v4-ecard__place">
                        {c.place}
                        {c.homes ? ` · ${c.homes} ${plural(c.homes, 'участок', 'участка', 'участков')}` : ''}
                      </span>
                      <h3 className="v4-ecard__title">{c.name}</h3>
                      <p className="v4-ecard__hook">{meta?.hook ?? est?.tagline ?? ''}</p>

                      {meta?.badges && meta.badges.length > 0 && (
                        <div className="v4-ecard__chips">
                          {meta.badges.slice(0, 3).map((b) => (
                            <span key={b} className="v4-ecard__chip">{b}</span>
                          ))}
                        </div>
                      )}

                      {tNames.length > 0 && (
                        <div className="v4-ecard__types">
                          {tNames.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      )}

                      <div className="v4-ecard__foot">
                        <a className="v4-pik-btn v4-pik-btn--accent" href={`/v4/poselok/${c.slug}`}>
                          <span>Открыть посёлок →</span>
                        </a>
                        <a className="v4-pik-btn" href={directHouseHref}>
                          <span>{freeHouses.length === 1 ? 'Смотреть дом' : 'Проекты'}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* 2. Скоро старт продаж: Промо Нововеличковская от 6,7 млн ₽ */}
        {plannedView && (
          <section className="v3-sec v4-sec v4-poselki-band" aria-labelledby="poselki-promo-h">
            <div className="v3-wrap">
              <div className="v4-promo-banner" data-move="up">
                <div>
                  <span className="v4-promo-banner__kicker">{NOVOVELICHKOVSKAYA_PROMO.kicker}</span>
                  <h2 id="poselki-promo-h" className="v4-promo-banner__price">
                    Нововеличковская · {NOVOVELICHKOVSKAYA_PROMO.price}
                  </h2>
                  <p className="v4-promo-banner__sub">{NOVOVELICHKOVSKAYA_PROMO.headline}</p>
                  <p className="v4-promo-banner__lead">{NOVOVELICHKOVSKAYA_PROMO.lead}</p>
                  <ul className="v4-promo-banner__list">
                    {NOVOVELICHKOVSKAYA_PROMO.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="v4-promo-banner__btns">
                    <a className="v4-promo-banner__btn-light" href="#evf-form">
                      Узнать о старте первым →
                    </a>
                    <a className="v4-promo-banner__btn-ghost" href={`/v4/poselok/${plannedView.slug}`}>
                      Подробнее о проекте
                    </a>
                  </div>
                </div>
                <div className="v4-promo-banner__visual">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={VILLAGE_META.novovelichkovskaya.cover}
                    alt={VILLAGE_META.novovelichkovskaya.coverAlt}
                    loading="lazy"
                  />
                  <span className="v4-promo-banner__caption">
                    Архитектурный облик и кирпичная кладка проектов «Хорошего дома» — от 6,7 млн ₽ на старте
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. Построенные и обжитые локации: Козет и Калина как два отдельных проекта БЕЗ числа домов */}
        {livedViews.length > 0 && (
          <section className="v3-sec v3-sec--linen v4-sec" aria-labelledby="poselki-lived-h">
            <div className="v3-wrap">
              <div className="v4-poselki-head">
                <div>
                  <p className="v4-num"><b>03</b> / Построенные и заселённые локации</p>
                  <h2 id="poselki-lived-h" className="v3-h2" data-move="lines">
                    Жилые улицы <em>с 2014 года</em>
                  </h2>
                </div>
                <p className="v3-lead">
                  Можно приехать, пройтись по готовым проездам и посмотреть, как кирпичные фасады и благоустройство живут спустя годы.
                </p>
              </div>

              <div className="v4-lived-grid">
                {livedViews.map((c) => {
                  const est = estates.find((x) => x.slug === c.slug)
                  const meta = VILLAGE_META[c.slug]
                  const visualSrc = meta?.genplanImage ?? meta?.cover ?? '/v4/estates/v6/yuzhnyy-veter.webp'
                  return (
                    <article key={c.slug} className="v4-ecard" data-move="up">
                      <a href={`/v4/poselok/${c.slug}`} className="v4-ecard__media">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={visualSrc} alt={meta?.coverAlt ?? c.name} loading="lazy" />
                        <div className="v4-ecard__overlay">
                          <span className="v3-status v3-status--off">
                            <i />
                            {estateSale(c)}
                          </span>
                        </div>
                      </a>
                      <div className="v4-ecard__body">
                        <span className="v4-ecard__place">{est?.address || c.place}</span>
                        <h3 className="v4-ecard__title">{c.name}</h3>
                        <p className="v4-ecard__hook">{meta?.hook ?? est?.description ?? ''}</p>
                        {meta?.badges && (
                          <div className="v4-ecard__chips">
                            {meta.badges.map((b) => (
                              <span key={b} className="v4-ecard__chip">{b}</span>
                            ))}
                          </div>
                        )}
                        <div className="v4-ecard__foot">
                          <a className="v4-pik-btn" href={`/v4/poselok/${c.slug}`}>
                            <span>Смотреть локацию и окружение →</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        <V4Final company={company} context="Посёлки v4: запись на показ" bg={v4img('И4')?.src ?? '/design/hero-morning.webp'} />
        <V4Footer since={company.since} phone={company.phone} />
      </MotionRoot>
      <StickyCta phone={company.phone} />
    </div>
  )
}
