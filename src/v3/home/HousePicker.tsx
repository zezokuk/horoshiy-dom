'use client'

import { useMemo, useRef, useState, type ReactNode, type TouchEvent } from 'react'
import { LeadForm } from '@/components/LeadForm'
import { plural } from '@/lib/format'
import '@/v4/catalogV4.css'

export type CardPhoto = {
  src: string
  alt?: string
  isPlan?: boolean
}

export type PickHouse = {
  code: string
  title: string
  area: number
  bedrooms?: number | null
  plot: string | null
  price: number
  estate: string
  photo?: string
  hoverPhoto?: string
  photos?: CardPhoto[]
  href: string
  caption: string
  monthlyPay?: number | null
  familyRate?: number
  isRender?: boolean
}

export type PickPlotOption = {
  code: string
  label: string
  estate: string
  area: number
  plot: string | null
  price: number
  href: string
}

export type PickProjectType = {
  slug: string
  num: number
  name: string
  area: number | null
  bedrooms: number | null
  storeys: string
  photo?: string
  hoverPhoto?: string
  photos?: CardPhoto[]
  plan?: string
  plan3d?: string
  free: number
  fromPrice: number | null
  maxPrice?: number | null
  monthlyPay?: number | null
  familyRate?: number
  isRender?: boolean
  href: string
  estates?: string[]
  estatesSummary?: string
  plotOptions?: PickPlotOption[]
}

const BUDGETS = [
  { id: 'all', label: 'Любая цена', min: 0, max: Infinity },
  { id: 'lt9', label: 'до 9 млн ₽', min: 0, max: 9e6 },
  { id: '9-12', label: '9 – 12 млн ₽', min: 9e6, max: 12e6 },
  { id: 'gt12', label: 'от 12 млн ₽', min: 12e6, max: Infinity },
]

const mln = (p: number) => `${(p / 1e6).toLocaleString('ru-RU', { maximumFractionDigits: 2 })} млн ₽`
const word = (n: number) =>
  n % 10 === 1 && n % 100 !== 11 ? 'дом' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'дома' : 'домов'

const typeNumOf = (title: string): number | null => {
  const m = title.match(/Тип\s+(\d+)/i)
  return m ? Number(m[1]) : null
}

function Chevron({ dir = 'right' }: { dir?: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={dir === 'left' ? { transform: 'rotate(180deg)' } : undefined}
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

function SquarePhotoCard({
  href,
  title,
  photo,
  hoverPhoto,
  photos,
  badge,
  isRender,
  extraClass,
  animateAttr,
  children,
}: {
  href: string
  title: string
  photo?: string
  hoverPhoto?: string
  photos?: CardPhoto[]
  badge?: string
  isRender?: boolean
  extraClass?: string
  animateAttr?: string
  children: ReactNode
}) {
  const slides = useMemo(() => {
    const out: CardPhoto[] = []
    const pushUnique = (item: CardPhoto | undefined) => {
      if (!item?.src || out.some((x) => x.src === item.src)) return
      out.push(item)
    }
    if (photos?.length) {
      photos.forEach(pushUnique)
    } else {
      if (photo) pushUnique({ src: photo, alt: title })
      if (hoverPhoto) pushUnique({ src: hoverPhoto, alt: title })
    }
    return out
  }, [photos, photo, hoverPhoto, title])

  const [activeIdx, setActiveIdx] = useState(0)
  const [manual, setManual] = useState(false)
  const touchOrigin = useRef<{ x: number; y: number } | null>(null)
  const safeIdx = slides.length ? activeIdx % slides.length : 0

  const step = (delta: number) => {
    if (slides.length <= 1) return
    setManual(true)
    setActiveIdx((cur) => (cur + delta + slides.length) % slides.length)
  }

  const goTo = (idx: number) => {
    setManual(true)
    setActiveIdx(idx)
  }

  const onTouchStart = (e: TouchEvent) => {
    touchOrigin.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }

  const onTouchEnd = (e: TouchEvent) => {
    if (!touchOrigin.current || slides.length <= 1) return
    const dx = e.changedTouches[0].clientX - touchOrigin.current.x
    const dy = e.changedTouches[0].clientY - touchOrigin.current.y
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1)
    }
    touchOrigin.current = null
  }

  return (
    <article
      className={`v3-card v4-sq-card${extraClass ? ` ${extraClass}` : ''}`}
      data-move={animateAttr}
      onMouseEnter={() => {
        if (!manual && slides.length > 1) setActiveIdx(1)
      }}
      onMouseLeave={() => {
        setManual(false)
        setActiveIdx(0)
      }}
    >
      <div className="v4-sq-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {slides.length > 0 ? (
          slides.map((s, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={s.src}
              className={`v4-sq-slide${i === safeIdx ? ' is-active' : ''}${s.isPlan ? ' is-plan' : ''}`}
              src={s.src}
              alt={i === 0 ? s.alt || title : ''}
              aria-hidden={i !== 0}
              decoding="async"
            />
          ))
        ) : (
          <span className="v3-card__noimg">Фото скоро</span>
        )}

        <a className="v4-sq-link" href={href} aria-label={title} />

        {isRender ? (
          <span className="v4-card-render-tag">Визуализация проекта</span>
        ) : (
          badge && <span className="v4-card-type-badge">{badge}</span>
        )}

        {slides.length > 1 && (
          <>
            <button
              type="button"
              className="v4-sq-nav v4-sq-nav--prev"
              aria-label="Предыдущий ракурс"
              onClick={() => step(-1)}
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              className="v4-sq-nav v4-sq-nav--next"
              aria-label="Следующий ракурс"
              onClick={() => step(1)}
            >
              <Chevron dir="right" />
            </button>
            <div className="v4-sq-dots" role="group" aria-label="Выбор ракурса">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  className={i === safeIdx ? 'is-on' : undefined}
                  title={s.isPlan ? 'Планировка' : `Ракурс ${i + 1}`}
                  aria-label={s.isPlan ? 'Планировка' : `Ракурс ${i + 1}`}
                  aria-pressed={i === safeIdx}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <a className="v3-card__body v4-sq-body" href={href}>
        {children}
      </a>
    </article>
  )
}

export function HousePicker({
  houses,
  projectTypes = [],
  catalogHref,
  grid = false,
  typeFilter = false,
  initialMode = 'types',
}: {
  houses: PickHouse[]
  projectTypes?: PickProjectType[]
  catalogHref: string
  grid?: boolean
  typeFilter?: boolean
  initialMode?: 'types' | 'houses'
}) {
  const estates = useMemo(() => [...new Set(houses.map((h) => h.estate))], [houses])
  const availableTypeNums = useMemo(() => {
    const nums = new Set<number>()
    houses.forEach((h) => {
      const n = typeNumOf(h.title)
      if (n) nums.add(n)
    })
    projectTypes.forEach((p) => {
      if (p.num <= 12) nums.add(p.num)
    })
    return [...nums].sort((a, b) => a - b)
  }, [houses, projectTypes])

  // По умолчанию показываем уникальные проекты без дублей фото, с переключением на конкретные дома в продаже
  const [mode, setMode] = useState<'types' | 'houses'>(projectTypes.length > 0 ? initialMode : 'houses')
  const [typeScope, setTypeScope] = useState<'all' | 'selling' | '1' | '2'>('all')
  const [bedrooms, setBedrooms] = useState<number | 'all'>('all')
  const [estate, setEstate] = useState<string>('all')
  const [budget, setBudget] = useState('all')
  const [typeNum, setTypeNum] = useState<number | 'all'>('all')
  const strip = useRef<HTMLDivElement>(null)

  const bedroomOptions = useMemo(() => {
    const vals = new Set<number>()
    houses.forEach((h) => {
      if (h.bedrooms) vals.add(h.bedrooms)
    })
    projectTypes.forEach((p) => {
      if (p.bedrooms) vals.add(p.bedrooms)
    })
    const arr = [...vals].sort((a, b) => a - b)
    return arr.length ? arr : [2, 3, 4]
  }, [houses, projectTypes])

  const b = BUDGETS.find((x) => x.id === budget)!
  const list = houses.filter(
    (h) =>
      estate !== 'Нововеличковская' &&
      (estate === 'all' || h.estate === estate) &&
      (typeNum === 'all' || typeNumOf(h.title) === typeNum) &&
      (bedrooms === 'all' || h.bedrooms === bedrooms) &&
      h.price >= b.min &&
      h.price < b.max,
  )

  const filteredTypes = useMemo(() => {
    return projectTypes.filter((p) => {
      if (estate === 'Нововеличковская') return false
      if (typeScope === 'selling' && p.free === 0) return false
      if (typeScope === '1' && (!p.storeys.startsWith('1 этаж') || p.storeys.includes('мансарда'))) return false
      if (typeScope === '2' && !p.storeys.includes('2') && !p.storeys.includes('мансарда')) return false
      if (typeNum !== 'all' && p.num !== typeNum) return false
      if (bedrooms !== 'all' && p.bedrooms !== bedrooms) return false
      if (estate !== 'all' && !(p.estates ?? []).includes(estate)) return false
      if (budget !== 'all') {
        if (!p.fromPrice) return false
        const lo = p.fromPrice
        const hi = p.maxPrice ?? p.fromPrice
        if (hi < b.min || lo >= b.max) return false
      }
      return true
    })
  }, [projectTypes, typeScope, typeNum, bedrooms, estate, budget, b.min, b.max])

  const hasActiveFilter =
    typeScope !== 'all' ||
    bedrooms !== 'all' ||
    estate !== 'all' ||
    budget !== 'all' ||
    typeNum !== 'all'

  const resetAllFilters = () => {
    setTypeScope('all')
    setBedrooms('all')
    setEstate('all')
    setBudget('all')
    setTypeNum('all')
  }

  const activeProject = useMemo(
    () => (typeNum !== 'all' ? projectTypes.find((p) => p.num === typeNum) : undefined),
    [projectTypes, typeNum],
  )

  const minPrice = list.length ? Math.min(...list.map((h) => h.price)) : 0
  const maxPrice = list.length ? Math.max(...list.map((h) => h.price)) : 0
  const scroll = (dir: number) =>
    strip.current?.scrollBy({
      left: dir * strip.current.clientWidth * 0.8,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })

  const waitlistBlock = projectTypes.length > 0 && (
    <div className="v4-pik-waitlist">
      <div>
        <span className="v4-pik-waitlist__eyebrow">
          <i />
          Скоро старт продаж
        </span>
        <h3>Посёлок «Нововеличковская»</h3>
        <p>
          Готовим новые участки ИЖС с проверенными проектами кирпичных домов. Оставьте номер — первыми сообщим о старте продаж и открытии бронирования по стартовым ценам.
        </p>
      </div>
      <LeadForm light cta="Встать в лист ожидания" target={{ estate: 'novovelichkovskaya', interest: 'future', context: 'Лист ожидания · Нововеличковская' }} />
    </div>
  )

  return (
    <div className="v3-pick v4-catalog-pick">
      <div className="v4-pik-panel" role="group" aria-label="Фильтры подбора дома">
        {/* Ряд 1: Режим, этажность, спальни, карта и живой счётчик */}
        <div className="v4-pik-bar v4-pik-row">
          {projectTypes.length > 0 && (
            <div className="v4-pik-seg" role="tablist" aria-label="Режим каталога">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'types'}
                className={`v4-pik-btn${mode === 'types' ? ' is-dark' : ''}`}
                onClick={() => setMode('types')}
              >
                <span>По типам домов · {projectTypes.length}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'houses'}
                className={`v4-pik-btn${mode === 'houses' ? ' is-dark' : ''}`}
                onClick={() => setMode('houses')}
              >
                <span>Все готовые дома · {houses.length}</span>
              </button>
            </div>
          )}

          {mode === 'types' && projectTypes.length > 0 && (
            <div className="v4-pik-group" role="group" aria-label="Наличие и этажность">
              {(
                [
                  ['all', 'Все'],
                  ['selling', 'В продаже'],
                  ['1', '1 этаж'],
                  ['2', 'Мансарда / 2 эт.'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`v4-pik-btn${typeScope === id ? ' is-dark' : ''}`}
                  aria-pressed={typeScope === id}
                  onClick={() => setTypeScope(id)}
                >
                  <span>{label}</span>
                </button>
              ))}
            </div>
          )}

          <div className="v4-pik-group" role="group" aria-label="Количество спален">
            {bedroomOptions.map((n) => (
              <button
                key={n}
                type="button"
                className={`v4-pik-btn${bedrooms === n ? ' is-dark' : ''}`}
                aria-pressed={bedrooms === n}
                onClick={() => setBedrooms(bedrooms === n ? 'all' : n)}
              >
                <span>{n} сп.</span>
              </button>
            ))}
          </div>

          <div className="v4-pik-row__tail">
            {mode === 'houses' && list.length > 0 && (
              <div className="v4-pik-pricepill" role="group" aria-label="Диапазон цены">
                <span className="v4-pik-pricepill__half">
                  <small>от</small> <b>{minPrice.toLocaleString('ru-RU')} ₽</b>
                </span>
                <i className="v4-pik-pricepill__div" aria-hidden />
                <span className="v4-pik-pricepill__half">
                  <small>до</small> <b>{maxPrice.toLocaleString('ru-RU')} ₽</b>
                </span>
              </div>
            )}

            <a href="/v4#karta" className="v4-pik-btn v4-pik-btn--map">
              <span>На карте</span>
              <i className="v4-pik-mapdot" aria-hidden />
            </a>

            <span className="v4-pik-btn v4-pik-btn--accent" aria-live="polite">
              <span>
                {mode === 'types'
                  ? estate === 'Нововеличковская'
                    ? 'Лист ожидания'
                    : `${filteredTypes.length} ${plural(filteredTypes.length, 'проект', 'проекта', 'проектов')}`
                  : estate === 'Нововеличковская'
                    ? 'Лист ожидания'
                    : `${list.length} ${word(list.length)}`}
              </span>
            </span>
          </div>
        </div>

        {/* Ряд 2: Выбор номера типа (1..12), бюджет, посёлки и кнопка сброса */}
        <div className="v4-pik-bar v4-pik-row v4-pik-row--sub">
          {typeFilter && availableTypeNums.length > 1 && (
            <div className="v4-pik-rooms" role="group" aria-label="Номер типа проекта">
              <span className="v4-pik-label">Тип:</span>
              <button
                type="button"
                className={`v4-pik-circle v4-pik-circle--wide${typeNum === 'all' ? ' is-on' : ''}`}
                aria-pressed={typeNum === 'all'}
                onClick={() => setTypeNum('all')}
              >
                Все
              </button>
              {availableTypeNums.map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`v4-pik-circle${typeNum === num ? ' is-on' : ''}`}
                  aria-pressed={typeNum === num}
                  aria-label={`Тип ${num}`}
                  onClick={() => setTypeNum(typeNum === num ? 'all' : num)}
                >
                  {num}
                </button>
              ))}
            </div>
          )}

          <div className="v4-pik-group" role="group" aria-label="Бюджет">
            {BUDGETS.slice(1).map((x) => (
              <button
                key={x.id}
                type="button"
                className={`v4-pik-btn${budget === x.id ? ' is-dark' : ''}`}
                aria-pressed={budget === x.id}
                onClick={() => setBudget(budget === x.id ? 'all' : x.id)}
              >
                <span>{x.label}</span>
              </button>
            ))}
          </div>

          {estates.length > 1 && (
            <div className="v4-pik-group" role="group" aria-label="Посёлок">
              <button
                type="button"
                className={`v4-pik-btn${estate === 'all' ? ' is-dark' : ''}`}
                aria-pressed={estate === 'all'}
                onClick={() => setEstate('all')}
              >
                <span>Все посёлки</span>
              </button>
              {estates.map((e) => (
                <button
                  key={e}
                  type="button"
                  className={`v4-pik-btn${estate === e ? ' is-dark' : ''}`}
                  aria-pressed={estate === e}
                  onClick={() => setEstate(estate === e ? 'all' : e)}
                >
                  <span>{e}</span>
                </button>
              ))}
              {projectTypes.length > 0 && (
                <button
                  type="button"
                  className={`v4-pik-btn${estate === 'Нововеличковская' ? ' is-dark' : ''}`}
                  aria-pressed={estate === 'Нововеличковская'}
                  onClick={() => setEstate(estate === 'Нововеличковская' ? 'all' : 'Нововеличковская')}
                >
                  <span>Нововеличковская · Скоро</span>
                </button>
              )}
            </div>
          )}

          {hasActiveFilter && (
            <button type="button" className="v4-pik-btn v4-pik-reset" onClick={resetAllFilters}>
              <span>Сбросить ×</span>
            </button>
          )}
        </div>
      </div>

      {mode === 'houses' && activeProject && (
        <div className="v4-type-banner">
          {activeProject.plan && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={activeProject.plan} alt={`Планировка ${activeProject.name}`} className="v4-type-banner__plan" />
          )}
          <div className="v4-type-banner__info">
            <b>Проект «{activeProject.name}»</b>
            <span>
              {activeProject.area ? `${activeProject.area} м² · ` : ''}
              {activeProject.bedrooms ? `${activeProject.bedrooms} ${plural(activeProject.bedrooms, 'спальня', 'спальни', 'спален')} · ` : ''}
              {activeProject.storeys}
            </span>
          </div>
          <a href={activeProject.href} className="v4-pik-btn">
            <span>Подробная планировка «{activeProject.name}» →</span>
          </a>
        </div>
      )}

      {/* Единая витрина: по типам (по умолчанию, без повторов) или все готовые дома */}
      {mode === 'types' && projectTypes.length > 0 ? (
        estate === 'Нововеличковская' ? (
          waitlistBlock
        ) : filteredTypes.length > 0 ? (
          <div className="v3-strip v3-strip--grid">
            {filteredTypes.map((p) => (
              <SquarePhotoCard
                key={p.slug}
                href={p.href}
                title={p.name}
                photo={p.photo}
                hoverPhoto={p.hoverPhoto}
                photos={p.photos}
                badge={p.name}
                isRender={p.isRender}
                extraClass="v4-type-card"
              >
                {p.free > 0 ? (
                  <span className="v3-status">
                    <i />
                    {p.free} {word(p.free)} в наличии
                  </span>
                ) : (
                  <span className="v3-status v3-status--off">
                    <i />
                    Под заказ
                  </span>
                )}
                <h3>
                  {p.name}
                  {p.area ? ` · ${p.area.toLocaleString('ru-RU')} м²` : ''}
                </h3>
                <p>
                  {p.bedrooms ? `${p.bedrooms} ${plural(p.bedrooms, 'спальня', 'спальни', 'спален')} · ` : ''}
                  {p.storeys}
                </p>
                {p.estatesSummary && <p className="v4-type-card__where">В продаже: {p.estatesSummary}</p>}
                <p className="v3-price">{p.fromPrice ? `от ${mln(p.fromPrice)}` : 'По запросу'}</p>
                {p.monthlyPay && (
                  <p className="v4-card-mort">
                    Семейная {p.familyRate ?? 6}% · от <b>{p.monthlyPay.toLocaleString('ru-RU')} ₽/мес</b>
                  </p>
                )}
              </SquarePhotoCard>
            ))}
          </div>
        ) : (
          <div className="v3-empty">
            <p>Проектов с такими параметрами не найдено.</p>
            <button type="button" className="v4-pik-btn" onClick={resetAllFilters}>
              Сбросить фильтры
            </button>
          </div>
        )
      ) : (
        <>
          {estate === 'Нововеличковская' && waitlistBlock}

          {estate !== 'Нововеличковская' &&
            (list.length > 0 ? (
              <div className="v3-strip-wrap">
                <div className={`v3-strip${grid ? ' v3-strip--grid' : ''}`} ref={strip}>
                  {list.map((h) => (
                    <SquarePhotoCard
                      key={h.code}
                      href={h.href}
                      title={h.title}
                      photo={h.photo}
                      hoverPhoto={h.hoverPhoto}
                      photos={h.photos}
                      isRender={h.isRender}
                      animateAttr="up"
                    >
                      <span className="v3-status">
                        <i />
                        Свободен
                      </span>
                      <h3>
                        {h.title} · {h.area.toLocaleString('ru-RU')} м²
                      </h3>
                      <p>
                        {h.estate}
                        {h.plot ? ` · ${h.plot}` : ''}
                      </p>
                      <p className="v3-price">{mln(h.price)}</p>
                      {h.monthlyPay && (
                        <p className="v4-card-mort">
                          Семейная {h.familyRate ?? 6}% · от <b>{h.monthlyPay.toLocaleString('ru-RU')} ₽/мес</b>
                        </p>
                      )}
                    </SquarePhotoCard>
                  ))}
                  {!grid && (
                    <a className="v3-card v3-card--all" href={catalogHref}>
                      Все дома
                      <br />в каталоге →
                    </a>
                  )}
                </div>
                {!grid && (
                  <div className="v3-strip__nav">
                    <button type="button" onClick={() => scroll(-1)} aria-label="Назад">
                      ←
                    </button>
                    <button type="button" onClick={() => scroll(1)} aria-label="Дальше">
                      →
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="v3-empty">
                <p>Свободных домов с такими параметрами пока нет.</p>
                <button type="button" className="v4-pik-btn" onClick={resetAllFilters}>
                  Сбросить фильтры
                </button>
              </div>
            ))}

          {estate === 'all' && waitlistBlock}
        </>
      )}
    </div>
  )
}
