'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { goal } from '@/components/Metrika'
import { annuity, formatArea, formatMillions, plural } from '@/lib/format'
import type { HouseView } from '@/lib/view'
import { ESTATE_GENPLANS, type EstateGenplanPlot, type GenplanStatus } from '@/v4/estateGenplans'
import { housePhotography } from '@/v4/housePhotography'
import { SPRINGS } from './motionTokens'
import './dinskayaGenplan.css'

function clampPan(value: number, extent: number, scale: number) {
  const limit = extent * (1 - 1 / scale) / 2
  return Math.max(-limit, Math.min(limit, value))
}

const cleanStreetOnly = (s: string) =>
  s
    .replace(/,?\s*уч\.?\s*\d+\s*[–-]\s*\d+/gi, '')
    .replace(/,?\s*уч\.?\s*\d+(?:\s*,\s*\d+)+/gi, '')
    .replace(/,?\s*\d+\s*[–-]\s*\d+$/g, '')
    .trim()

const shortStreet = (s: string) =>
  cleanStreetOnly(s).replace('ул. ', '').replace('300-летия Кубанского войска', '300-летия')

const ptsStr = (pts: number[][]) => pts.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ')
const centerOf = (pts: number[][]) => ({
  x: pts.reduce((a, b) => a + b[0], 0) / pts.length,
  y: pts.reduce((a, b) => a + b[1], 0) / pts.length,
})

const slugFromType = (typeName: string): string => {
  const m = typeName.match(/тип\s*(\d+)(?:\s*\((в\d+)\))?/i)
  if (!m) return 'tip-5'
  return m[2] ? `tip-${m[1]}-${m[2].toLowerCase().replace('в', 'v')}` : `tip-${m[1]}`
}

export function EstateGenplan({
  slug = 'dinskaya',
  houses,
  infrastructure,
  nearby,
  family = { rate: 6, years: 30, minDown: 20, limit: 6_000_000 },
  estateHref,
  hideEstateLink = false,
}: {
  slug?: string
  houses: HouseView[]
  infrastructure: string[]
  nearby: { label: string; value: string }[]
  family?: { rate: number; years: number; minDown: number; limit: number }
  estateHref?: string
  hideEstateLink?: boolean
  onBackToMap?: () => void
}) {
  const config = ESTATE_GENPLANS[slug] ?? ESTATE_GENPLANS.dinskaya
  const PLOTS = config.plots
  const FULL_BOX = { x: 0, y: 0, w: config.width, h: config.height }
  const unit = config.width / 520
  const targetEstateHref = estateHref ?? `/v4/poselok/${config.slug}`

  const [layer, setLayer] = useState<'aerial' | 'scheme'>('aerial')
  const [showList, setShowList] = useState(false)
  const [showInfra, setShowInfra] = useState(false)
  const [mobHintSeen, setMobHintSeen] = useState(false)
  const reduced = useReducedMotion()

  const infraButton = useRef<HTMLButtonElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<Element | null>(null)
  const suppressClick = useRef(false)
  const hoverTimerRef = useRef<number | null>(null)
  const dragRef = useRef<{ x: number; y: number; px: number; py: number; unitsPerPixel: number } | null>(null)

  const [zoomScale, setZoomScale] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [pinnedPlotId, setPinnedPlotId] = useState<number | null>(null)
  const [hoverPlotId, setHoverPlotId] = useState<number | null>(null)

  const houseByCode = useMemo(() => {
    const map = new Map<string, HouseView>()
    houses.forEach((h) => map.set(h.code, h))
    return map
  }, [houses])

  const houseByPlotNo = useMemo(() => {
    const map = new Map<number, HouseView>()
    houses.forEach((h) => {
      if (h.plotNo != null) map.set(h.plotNo, h)
    })
    return map
  }, [houses])

  const resolvePlotHouse = (p: EstateGenplanPlot): HouseView | null => {
    if (p.houseCode && houseByCode.has(p.houseCode)) return houseByCode.get(p.houseCode)!
    if (p.n != null && houseByPlotNo.has(p.n)) return houseByPlotNo.get(p.n)!
    return null
  }

  const plotStatusOf = (p: EstateGenplanPlot): GenplanStatus => {
    const h = resolvePlotHouse(p)
    if (h) return h.status
    return p.defaultStatus
  }

  const listRows = useMemo(() => {
    if (config.hideHomeCount) {
      // Для заселённых Козета и Калины показываем только уникальные проекты без общего числа домов
      const seen = new Set<string>()
      const rows: { plot: EstateGenplanPlot; house: HouseView }[] = []
      for (const p of PLOTS) {
        const h = resolvePlotHouse(p)
        if (!h || seen.has(h.code)) continue
        seen.add(h.code)
        rows.push({ plot: p, house: h })
      }
      return rows
    }
    return PLOTS.filter((p) => plotStatusOf(p) === 'free')
      .map((p) => ({ plot: p, house: resolvePlotHouse(p)! }))
      .filter((x) => Boolean(x.house))
      .sort((a, b) => a.house.price - b.house.price)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [PLOTS, houseByCode, houseByPlotNo, config.hideHomeCount])

  const counts = useMemo(() => {
    let free = 0
    let reserved = 0
    let sold = 0
    let pending = 0
    PLOTS.forEach((p) => {
      const st = plotStatusOf(p)
      if (st === 'free') free++
      else if (st === 'reserved') reserved++
      else if (st === 'sold') sold++
      else pending++
    })
    return { free, reserved, sold, pending }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [PLOTS, houseByCode, houseByPlotNo])

  const displayedPlotId = pinnedPlotId ?? hoverPlotId
  const activePlot = useMemo(() => PLOTS.find((p) => p.id === displayedPlotId) ?? null, [PLOTS, displayedPlotId])
  const activeHouse = activePlot ? resolvePlotHouse(activePlot) : null
  const activeFallbackHouse = activePlot?.fallbackHouseCode ? houseByCode.get(activePlot.fallbackHouseCode) ?? null : null
  const activeTypeSlug = activePlot ? slugFromType(activeHouse?.title ?? activePlot.type) : undefined
  const activeFrame = activePlot
    ? (housePhotography(activeHouse?.code ?? '', activeTypeSlug)[0] ??
       (activeFallbackHouse ? housePhotography(activeFallbackHouse.code)[0] : undefined))
    : undefined
  const activePhoto = activeFrame?.src ?? activeHouse?.photoCard ?? activeHouse?.photo ?? activeFallbackHouse?.photo
  const activeMediaCode = activeHouse?.code ?? ''
  const activeIsRender = activePlot
    ? /tip[-_]?12/i.test(activeMediaCode) || /тип\s*12/i.test(activeHouse?.title ?? activePlot.type)
    : false
  const isPinned = pinnedPlotId !== null && activePlot?.id === pinnedPlotId

  const hoveredTipPlot = useMemo(
    () => (pinnedPlotId !== null && hoverPlotId !== null && hoverPlotId !== pinnedPlotId ? PLOTS.find((p) => p.id === hoverPlotId) ?? null : null),
    [PLOTS, pinnedPlotId, hoverPlotId],
  )
  const hoveredTipHouse = hoveredTipPlot ? resolvePlotHouse(hoveredTipPlot) : null

  const activeMonthly = useMemo(() => {
    if (!activeHouse || activeHouse.status !== 'free' || !activeHouse.price) return 0
    const share = Math.max(family.minDown, Math.ceil(((activeHouse.price - family.limit) / activeHouse.price) * 100))
    const credit = activeHouse.price * (1 - share / 100)
    return Math.round(annuity(credit, family.rate, family.years))
  }, [activeHouse, family])

  // Центрируем горизонтальный вьюпорт на телефоне, чтобы были видны ключевые участки
  useEffect(() => {
    const vp = viewportRef.current
    if (!vp || window.innerWidth > 860) return
    const center = Math.max(0, (vp.scrollWidth - vp.clientWidth) / 2)
    vp.scrollLeft = center
  }, [slug])

  // Блокируем фоновый скролл на телефоне при открытом bottom-sheet
  useEffect(() => {
    if (pinnedPlotId === null) return
    const isMob = window.matchMedia('(max-width: 860px)').matches
    if (isMob) {
      const prev = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'
      closeRef.current?.focus({ preventScroll: true })
      return () => {
        document.documentElement.style.overflow = prev
      }
    }
    closeRef.current?.focus({ preventScroll: true })
  }, [pinnedPlotId])

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current)
    }
  }, [])

  const cancelHoverClose = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  const scheduleHoverClose = (delay = 250) => {
    cancelHoverClose()
    hoverTimerRef.current = window.setTimeout(() => {
      setHoverPlotId(null)
    }, delay)
  }

  const closePlot = () => {
    cancelHoverClose()
    setPinnedPlotId(null)
    setHoverPlotId(null)
    const trigger = triggerRef.current
    if (trigger instanceof HTMLElement || trigger instanceof SVGElement) trigger.focus()
  }

  const handleSelectPlot = (id: number, trigger?: Element) => {
    cancelHoverClose()
    if (trigger) triggerRef.current = trigger
    setPinnedPlotId(id)
    setHoverPlotId(null)
    setShowInfra(false)
    setMobHintSeen(true)
    goal('v4_plot_click', { estate: config.slug, plot: id })
  }

  const handleHoverEnter = (id: number) => {
    cancelHoverClose()
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (showList || showInfra) return
    setHoverPlotId(id)
  }

  const handleHoverLeave = () => {
    if (pinnedPlotId !== null) {
      setHoverPlotId(null)
      return
    }
    scheduleHoverClose(260)
  }

  const resetView = () => {
    setZoomScale(1)
    setPan({ x: 0, y: 0 })
  }

  const zoomTo = (value: number) => {
    const scale = Math.max(1, Math.min(2.6, Number(value.toFixed(2))))
    setZoomScale(scale)
    setPan(({ x, y }) => ({
      x: clampPan(x, FULL_BOX.w, scale),
      y: clampPan(y, FULL_BOX.h, scale),
    }))
  }

  const statusTextOf = (p: EstateGenplanPlot, st: GenplanStatus) => {
    if (config.hideHomeCount) {
      return `Построен и заселён · ${p.type}`
    }
    const numSuffix = p.n != null ? ` · участок № ${p.n}` : ''
    if (st === 'free') return `Свободен${numSuffix}`
    if (st === 'reserved') return `В брони${numSuffix}`
    if (st === 'sold') return `Продан${numSuffix}`
    return `Уточняется${numSuffix}`
  }

  const stageStyle = {
    '--gp-ratio': `${config.width} / ${config.height}`,
    '--gp-mob-w': `${config.mobileMinWidth}px`,
  } as CSSProperties

  return (
    <div className="np-gp">
      {!mobHintSeen && (
        <p className="np-gp__mob-hint" aria-hidden>
          Листайте генплан вбок и нажмите на любой дом
        </p>
      )}
      <div
        className={`np-gp__stage${zoomScale > 1 ? ' is-pannable' : ''}`}
        style={stageStyle}
        onKeyDown={(e) => {
          if (e.key !== 'Escape') return
          if (displayedPlotId !== null) closePlot()
          else if (showInfra) {
            setShowInfra(false)
            infraButton.current?.focus()
          } else if (showList) {
            setShowList(false)
            e.currentTarget.querySelector<HTMLButtonElement>('.np-gp__pill')?.focus()
          }
        }}
      >
        <div
          ref={viewportRef}
          className="np-gp__viewport"
          onScroll={() => {
            if (!mobHintSeen) setMobHintSeen(true)
          }}
        >
          <svg
            viewBox={`0 0 ${config.width} ${config.height}`}
            preserveAspectRatio="xMidYMid meet"
            className={`np-gp__svg np-gp__svg--${layer}`}
            role="group"
            aria-label={`Интерактивный генплан посёлка «${config.name}»`}
            onPointerDown={(e) => {
              suppressClick.current = false
              if (zoomScale <= 1 || !e.isPrimary || e.button !== 0) return
              const pixelScale = e.currentTarget.getScreenCTM()?.a ?? 1
              dragRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, unitsPerPixel: 1 / (pixelScale * zoomScale) }
            }}
            onPointerMove={(e) => {
              const drag = dragRef.current
              if (!drag || !e.isPrimary) return
              const dx = e.clientX - drag.x
              const dy = e.clientY - drag.y
              if (!suppressClick.current && Math.hypot(dx, dy) < 5) return
              suppressClick.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              e.currentTarget.classList.add('is-dragging')
              setPan({
                x: clampPan(drag.px - dx * drag.unitsPerPixel, FULL_BOX.w, zoomScale),
                y: clampPan(drag.py - dy * drag.unitsPerPixel, FULL_BOX.h, zoomScale),
              })
            }}
            onPointerUp={(e) => {
              dragRef.current = null
              e.currentTarget.classList.remove('is-dragging')
            }}
            onPointerCancel={(e) => {
              dragRef.current = null
              e.currentTarget.classList.remove('is-dragging')
            }}
            onPointerLeave={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) dragRef.current = null
            }}
          >
            <defs>
              <filter id={`np-pin-shadow-${config.slug}`} x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy={1.1 * unit} stdDeviation={1.2 * unit} floodColor="#0c1b11" floodOpacity="0.34" />
              </filter>
            </defs>

            <g
              className="np-gp__canvas"
              style={{ transform: `translate(${-pan.x * zoomScale}px, ${-pan.y * zoomScale}px) scale(${zoomScale})` }}
            >
              {layer === 'aerial' ? (
                <image href={config.image} x={0} y={0} width={config.width} height={config.height} preserveAspectRatio="none" />
              ) : (
                <rect x={0} y={0} width={config.width} height={config.height} fill="#efeadd" />
              )}

              {PLOTS.map((p) => {
                const st = plotStatusOf(p)
                const h = resolvePlotHouse(p)
                const isSel = displayedPlotId === p.id
                const isHov = hoverPlotId === p.id
                const c = centerOf(p.poly)
                const isFree = st === 'free'
                const pinRadius = isSel ? 6.1 * unit : isFree ? 5.1 * unit : config.hideHomeCount ? 4.4 * unit : 3.9 * unit
                const polyStroke = isSel || isHov ? 1.45 * unit : isFree ? 0.85 * unit : 0.6 * unit
                const pinStroke = isSel ? 1.35 * unit : isFree ? 1.15 * unit : 0.85 * unit
                const textSize = (p.pinLabel.length > 2 ? 3.2 : 3.9) * unit
                const labelDesc = config.hideHomeCount
                  ? `${p.type}, построен и заселён`
                  : `Участок ${p.n ?? p.pinLabel}, ${h?.title ?? p.type}, ${st === 'free' ? `свободен, ${h ? formatMillions(h.price) : ''}` : st === 'reserved' ? 'бронь' : st === 'sold' ? 'продан' : 'уточнить статус'}`

                return (
                  <g
                    key={p.id}
                    className={`v4-gp__plot np-gp__plot np-gp__plot--${st}${isSel ? ' is-sel' : ''}${isHov ? ' is-hov' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={labelDesc}
                    onMouseEnter={() => handleHoverEnter(p.id)}
                    onMouseLeave={handleHoverLeave}
                    onClick={(e) => {
                      if (!suppressClick.current) handleSelectPlot(p.id, e.currentTarget)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelectPlot(p.id, e.currentTarget)
                      }
                    }}
                  >
                    <polygon className="np-gp__poly" points={ptsStr(p.poly)} style={{ strokeWidth: polyStroke }} />
                    {layer === 'scheme' && p.house && (
                      <polygon className="np-gp__scheme-house" points={ptsStr(p.house)} style={{ strokeWidth: 0.35 * unit }} />
                    )}
                    <g
                      className={`np-gp__pin np-gp__pin--${st}${isSel ? ' is-sel' : ''}`}
                      filter={isFree || isSel || config.hideHomeCount ? `url(#np-pin-shadow-${config.slug})` : undefined}
                    >
                      <circle cx={c.x} cy={c.y} r={pinRadius} style={{ strokeWidth: pinStroke }} />
                      <text x={c.x} y={c.y + textSize * 0.36} textAnchor="middle" style={{ fontSize: `${textSize}px` }}>
                        {p.pinLabel}
                      </text>
                    </g>
                  </g>
                )
              })}
            </g>
          </svg>
        </div>

        <div className="np-gp__top-left">
          {listRows.length > 0 && (
            <button
              type="button"
              className={`np-gp__pill${showList ? ' is-active' : ''}`}
              aria-expanded={showList}
              onClick={() => {
                setPinnedPlotId(null)
                setHoverPlotId(null)
                setShowInfra(false)
                setShowList((v) => !v)
              }}
            >
              <span className="np-gp__pill-icon" aria-hidden>☰</span>
              <span>
                {showList
                  ? 'Скрыть список'
                  : config.hideHomeCount
                    ? `Проекты посёлка (${listRows.length})`
                    : `Показать список (${counts.free})`}
              </span>
            </button>
          )}

          {hoveredTipPlot && !showList && (
            <div className="np-gp__hover-tip" aria-hidden>
              <span className={`np-gp__dot np-gp__dot--${plotStatusOf(hoveredTipPlot)}`} />
              <b>{hoveredTipPlot.n != null ? `Уч. № ${hoveredTipPlot.n}` : hoveredTipPlot.type}</b>
              <span>{hoveredTipHouse ? hoveredTipHouse.title.split(',')[0] : hoveredTipPlot.type}</span>
              {hoveredTipHouse && !config.hideHomeCount && (
                <em>{formatArea(hoveredTipHouse.area)} м² · {formatMillions(hoveredTipHouse.price)}</em>
              )}
            </div>
          )}
        </div>

        <AnimatePresence>
          {showList && listRows.length > 0 && (
            <motion.aside
              key="list"
              className="np-gp__list-drawer"
              aria-label={`Список домов в посёлке «${config.name}»`}
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: -12, y: 6 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: -8, y: 4, pointerEvents: 'none', transition: reduced ? { duration: 0 } : SPRINGS.drawerExit }}
              transition={reduced ? { duration: 0 } : SPRINGS.drawer}
            >
              <div className="np-gp__list-head">
                <div>
                  <b>{config.hideHomeCount ? 'Построенные проекты' : 'Свободные дома'}</b>
                  <span>
                    {config.hideHomeCount
                      ? `${listRows.length} ${plural(listRows.length, 'типовой проект', 'типовых проекта', 'типовых проектов')}`
                      : `${counts.free} ${plural(counts.free, 'участок', 'участка', 'участков')} в продаже`}
                  </span>
                </div>
                <button type="button" onClick={() => setShowList(false)} aria-label="Закрыть список">
                  ✕
                </button>
              </div>
              <ul className="np-gp__list-items">
                {listRows.map(({ plot, house }) => (
                  <li key={plot.id}>
                    <button
                      type="button"
                      className={displayedPlotId === plot.id ? 'is-sel' : undefined}
                      onClick={(e) => {
                        setShowList(false)
                        handleSelectPlot(plot.id, e.currentTarget)
                      }}
                    >
                      <span className="np-gp__list-num">{plot.pinLabel}</span>
                      <span className="np-gp__list-main">
                        <b>{house.title.split(',')[0]} · {formatArea(house.area)} м²</b>
                        <small>{shortStreet(plot.street)} · {(plot.area / 100).toFixed(1).replace('.', ',')} сот.</small>
                      </span>
                      <strong className="np-gp__list-price">
                        {config.hideHomeCount ? 'Заселён' : formatMillions(house.price)}
                      </strong>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.aside>
          )}
        </AnimatePresence>

        <div className="np-gp__zoom" role="group" aria-label="Масштаб генплана">
          <button type="button" disabled={zoomScale >= 2.6} onClick={() => zoomTo(zoomScale * 1.28)} aria-label="Приблизить генплан">
            +
          </button>
          <button type="button" disabled={zoomScale <= 1} onClick={() => zoomTo(zoomScale / 1.28)} aria-label="Отдалить генплан">
            −
          </button>
          {zoomScale > 1.02 && (
            <button type="button" onClick={resetView} aria-label="Сбросить масштаб" className="np-gp__zoom-reset">
              ↺
            </button>
          )}
        </div>

        <div className="np-gp__bottom-bar">
          {config.hideHomeCount ? (
            <ul className="np-gp__legend" aria-label="Статус посёлка">
              <li><i className="is-sold" />Реализован · все дома заселены · нажмите на любой дом</li>
            </ul>
          ) : (
            <ul className="np-gp__legend" aria-label="Статусы участков">
              <li><i className="is-free" />Свободно ({counts.free})</li>
              {counts.reserved > 0 && <li><i className="is-res" />Бронь ({counts.reserved})</li>}
              <li><i className="is-sold" />Продано ({counts.sold})</li>
              {counts.pending > 0 && <li><i className="is-pending" />Уточняется ({counts.pending})</li>}
            </ul>
          )}

          <div className="np-gp__controls">
            {(infrastructure.length > 0 || nearby.length > 0) && (
              <button
                type="button"
                ref={infraButton}
                className="np-gp__switch"
                aria-expanded={showInfra}
                onClick={() => {
                  setPinnedPlotId(null)
                  setHoverPlotId(null)
                  setShowList(false)
                  setShowInfra((value) => !value)
                }}
              >
                Инфраструктура <span aria-hidden>{showInfra ? '−' : '+'}</span>
              </button>
            )}

            <div className="np-gp__mode" role="group" aria-label="Режим отображения">
              <button type="button" aria-pressed={layer === 'aerial'} onClick={() => setLayer('aerial')}>
                {layer === 'aerial' && (
                  <motion.span
                    layoutId={`np-gp-mode-pill-${config.slug}`}
                    className="np-gp__mode-pill"
                    transition={reduced ? { duration: 0 } : SPRINGS.pill}
                  />
                )}
                <span className="np-gp__mode-label">Вид сверху</span>
              </button>
              <button type="button" aria-pressed={layer === 'scheme'} onClick={() => setLayer('scheme')}>
                {layer === 'scheme' && (
                  <motion.span
                    layoutId={`np-gp-mode-pill-${config.slug}`}
                    className="np-gp__mode-pill"
                    transition={reduced ? { duration: 0 } : SPRINGS.pill}
                  />
                )}
                <span className="np-gp__mode-label">Схема</span>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showInfra && (
            <motion.aside
              key="infra"
              className="np-gp__infra-card"
              aria-label={`Инфраструктура: ${config.name}`}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6, pointerEvents: 'none', transition: reduced ? { duration: 0 } : SPRINGS.drawerExit }}
              transition={reduced ? { duration: 0 } : SPRINGS.drawer}
            >
              <button
                type="button"
                className="np-gp__infra-close"
                onClick={() => {
                  setShowInfra(false)
                  infraButton.current?.focus()
                }}
                aria-label="Закрыть инфраструктуру"
              >
                ×
              </button>
              <h3>Рядом с посёлком</h3>
              <ul>{infrastructure.map((item) => <li key={item}>{item}</li>)}</ul>
              {nearby.map((item) => <p key={item.label}>{item.label} · {item.value}</p>)}
            </motion.aside>
          )}
        </AnimatePresence>

        {isPinned && <div className="np-gp__backdrop" onClick={closePlot} aria-hidden />}

        <AnimatePresence mode="wait">
          {activePlot && (
            <motion.aside
              key={`plot-${config.slug}-${activePlot.id}`}
              className={`v4-gp__card np-gp__drawer${isPinned ? ' is-pinned' : ' is-hover-preview'}`}
              aria-label={activePlot.n != null ? `Карточка участка № ${activePlot.n}` : `Карточка проекта ${activePlot.type}`}
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: 14, y: 6 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: 10, pointerEvents: 'none', transition: reduced ? { duration: 0 } : SPRINGS.drawerExit }}
              transition={reduced ? { duration: 0 } : SPRINGS.drawer}
              onMouseEnter={cancelHoverClose}
              onMouseLeave={() => {
                if (pinnedPlotId === null) scheduleHoverClose(220)
              }}
            >
              <span className="np-gp__drawer-handle" aria-hidden />
              <button type="button" ref={closeRef} className="np-gp__drawer-close" onClick={closePlot} aria-label="Закрыть карточку участка">
                ✕
              </button>

              <div className="np-gp__drawer-scroll">
                {activePhoto ? (
                  <div className="np-gp__drawer-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={activePhoto} alt={activeFrame?.alt ?? activeHouse?.title ?? activePlot.type} />
                    <span className="np-gp__drawer-tag">{activeIsRender ? 'Визуализация проекта' : 'Изображение проекта'}</span>
                  </div>
                ) : (
                  <div className="np-gp__drawer-img np-gp__drawer-img--empty">
                    <span>{activePlot.n != null ? `Участок № ${activePlot.n} · ` : ''}{activePlot.type}</span>
                  </div>
                )}

                <div className="np-gp__drawer-body">
                  <p className={`v3-status np-gp__status--${plotStatusOf(activePlot)}`}>
                    <i />
                    {statusTextOf(activePlot, plotStatusOf(activePlot))}
                  </p>

                  <h4>
                    {activeHouse
                      ? `${activeHouse.title.split(',')[0]} · ${formatArea(activeHouse.area)} м²`
                      : `${activePlot.type}${activePlot.n != null ? ` · участок № ${activePlot.n}` : ''}`}
                  </h4>
                  <p className="np-gp__drawer-addr">
                    {config.placePrefix} · {cleanStreetOnly(activePlot.street)}
                    {!config.hideHomeCount && activePlot.n != null ? ` · участок № ${activePlot.n}` : ''}
                  </p>

                  <dl className="np-gp__drawer-specs">
                    <div>
                      <dt>Участок</dt>
                      <dd>{(activePlot.area / 100).toFixed(1).replace('.', ',')} сот.</dd>
                    </div>
                    {activeHouse?.bedrooms && (
                      <div>
                        <dt>Спальни</dt>
                        <dd>{activeHouse.bedrooms}</dd>
                      </div>
                    )}
                    <div>
                      <dt>Отделка</dt>
                      <dd>White Box</dd>
                    </div>
                  </dl>

                  {activeHouse && !config.hideHomeCount && activeHouse.status !== 'sold' ? (
                    <div className="np-gp__drawer-pricebox">
                      <p className="np-gp__drawer-price">{formatMillions(activeHouse.price)}</p>
                      {activeMonthly > 0 && (
                        <p className="np-gp__drawer-mort">
                          от <b>{activeMonthly.toLocaleString('ru-RU')} ₽/мес</b> по семейной ипотеке при ставке {family.rate.toLocaleString('ru-RU')}%
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="np-gp__drawer-note">
                      {config.hideHomeCount
                        ? 'Дом построен и заселён. Можно изучить планировку этого проекта и выбрать похожий готовый дом в продаже.'
                        : plotStatusOf(activePlot) === 'sold'
                          ? 'Этот участок уже обрёл хозяев. Посмотрите свободный дом рядом или подберите похожий вариант.'
                          : 'Статус и стоимость участка уточняются у отдела продаж.'}
                    </p>
                  )}
                </div>
              </div>

              <div className="np-gp__drawer-foot">
                {activeHouse ? (
                  config.hideHomeCount ? (
                    <div className="np-gp__drawer-pair">
                      <a
                        className="v3-btn v3-btn--main"
                        href={`/v4/dom/${activeHouse.code}`}
                        onClick={() => goal('v4_house_open', { code: activeHouse.code, from: 'genplan_drawer' })}
                      >
                        Смотреть проект →
                      </a>
                      <a className="v4-pik-btn" href="/v4/doma">
                        <span>В продаже</span>
                      </a>
                    </div>
                  ) : (
                    <a
                      className="v3-btn v3-btn--main np-gp__drawer-cta"
                      href={`/v4/dom/${activeHouse.code}`}
                      onClick={() => goal('v4_house_open', { code: activeHouse.code, from: 'genplan_drawer' })}
                    >
                      Открыть дом →
                    </a>
                  )
                ) : activeFallbackHouse ? (
                  <div className="np-gp__drawer-pair">
                    <a className="v3-btn v3-btn--main" href={`/v4/dom/${activeFallbackHouse.code}`}>
                      Свободный дом →
                    </a>
                    <a className="v4-pik-btn" href={hideEstateLink ? '#evf-form' : targetEstateHref} onClick={closePlot}>
                      <span>Записаться</span>
                    </a>
                  </div>
                ) : (
                  <div className="np-gp__drawer-pair">
                    {listRows.length > 0 && (
                      <button
                        type="button"
                        className="v3-btn v3-btn--main"
                        onClick={() => {
                          closePlot()
                          setShowList(true)
                          requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('.np-gp__list-items button')?.focus())
                        }}
                      >
                        Свободные дома
                      </button>
                    )}
                    <a className="v4-pik-btn" href={hideEstateLink ? '#evf-form' : targetEstateHref} onClick={closePlot}>
                      <span>Уточнить</span>
                    </a>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
