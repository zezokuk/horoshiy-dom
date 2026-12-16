'use client'

import { useState } from 'react'
import type { RoomLabel } from '@/lib/view'

const m2 = (a: number) => `${a.toLocaleString('ru-RU')} м²`

/**
 * The project's plan as a furnished top-down 3D cutaway render with interactive room labels on it,
 * paired with a clean 2D blueprint tab and download/fullscreen links.
 */
export function PlanRender({ render, plan, rooms, alt }: { render: string; plan?: string | null; rooms: RoomLabel[]; alt: string }) {
  const [view, setView] = useState<'render' | 'plan'>('render')
  const [on, setOn] = useState<number | null>(null)
  const light = (i: number | null) => () => setOn(i)
  const downloadHref = plan || render
  const activeImg = view === 'plan' && plan ? plan : render

  return (
    <div className="pr">
      <div className="pr__bar">
        {plan && (
          <div className="pr__tabs" role="tablist" aria-label="Вид планировки">
            <button type="button" role="tab" aria-selected={view === 'render'} onClick={() => setView('render')}>
              3D с мебелью
            </button>
            <button type="button" role="tab" aria-selected={view === 'plan'} onClick={() => setView('plan')}>
              Чертёж с размерами
            </button>
          </div>
        )}
        <div className="pr__actions">
          <a href={downloadHref} download>Скачать планировку ↓</a>
          <a href={activeImg} target="_blank" rel="noreferrer">Открыть крупно ↗</a>
        </div>
      </div>

      <div className={`pr__stage ${view === 'plan' ? 'pr__stage--plan' : ''}`}>
        {view === 'render' ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={render} alt={`${alt}: 3D-планировка с мебелью`} loading="lazy" decoding="async" />
            {rooms.map((r, i) => (
              <span
                key={`${r.name}-${i}`}
                className={`pr__room ${on === i ? 'is-on' : ''}`}
                style={{ left: `${r.x}%`, top: `${r.y}%` }}
                onMouseEnter={light(i)}
                onMouseLeave={light(null)}
              >
                <b>{m2(r.area)}</b>
                <i>{r.name}</i>
              </span>
            ))}
          </>
        ) : (
          plan && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={plan} alt={alt} loading="lazy" decoding="async" />
          )
        )}
      </div>

      {rooms.length > 0 && (
        <ul className="pr__list">
          {rooms.map((r, i) => (
            <li key={`${r.name}-${i}`}>
              <button
                type="button"
                className={on === i ? 'is-on' : ''}
                onMouseEnter={light(i)}
                onMouseLeave={light(null)}
                onFocus={light(i)}
                onBlur={light(null)}
                onClick={() => setView('render')}
              >
                {r.name} <b>{m2(r.area)}</b>
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="pr__note">Мебель на 3D-виде — пример расстановки. Точные площади и стены указаны на чертеже проекта.</p>
    </div>
  )
}
