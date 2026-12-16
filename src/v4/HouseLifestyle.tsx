'use client'

import { useRef, useState } from 'react'
import type { HouseFrame } from './housePhotography'

const COUNTRY_PILLARS = [
  {
    title: 'Свой двор вместо тесной парковки',
    text: 'Участок 4–6 соток с забором, откатно-распашными воротами и местом для террасы и сада.',
  },
  {
    title: 'Готовые тихие улицы',
    text: 'Дома строятся единым архитектурным ансамблем — без случайного самостроя по соседству.',
  },
  {
    title: '12 лет опыта на Юге России',
    text: 'Реализованные посёлки «Козет» и «Калина» полностью заселены, офис продаж работает прямо на месте.',
  },
]

export function HouseLifestyle({ frames, typeName }: { frames: readonly HouseFrame[]; typeName: string }) {
  const [active, setActive] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  if (!frames.length) return null

  const current = frames[active] ?? frames[0]
  const openAt = (idx: number) => {
    setActive(idx)
    dialog.current?.showModal()
  }

  return (
    <section className="hd-section hd-lifestyle" aria-label="Сценарии жизни в доме">
      <div className="hd-lifestyle-head">
        <div>
          <span className="hd-lifestyle-eyebrow">Загородная жизнь · {typeName}</span>
          <h2>Как здесь можно жить</h2>
        </div>
        <p className="hd-lifestyle-note">
          Мебель и сад показаны как возможный сценарий. Дом передаётся в готовой предчистовой отделке <b>White Box</b> — без грязных черновых работ.
        </p>
      </div>

      <div className="hd-lifestyle-grid">
        {frames.map((frame, i) => (
          <article key={frame.src} className="hd-life-card">
            <button
              type="button"
              className="hd-life-media"
              onClick={() => openAt(i)}
              aria-label={`Открыть в полном размере: ${frame.title ?? frame.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={frame.src} alt={frame.alt} loading="lazy" />
              <span className="hd-life-badge">White Box · пример</span>
            </button>
            <div className="hd-life-body">
              <h3>{frame.title ?? `Сценарий ${i + 1}`}</h3>
              <p>{frame.caption}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="hd-life-pillars" aria-label="Преимущества жизни за городом">
        {COUNTRY_PILLARS.map((item) => (
          <div key={item.title} className="hd-pillar">
            <b>{item.title}</b>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <dialog className="hd-lightbox" ref={dialog} aria-label="Сценарий жизни на весь экран">
        <div className="hd-lightbox-panel">
          <div className="hd-lightbox-top">
            <span className="hd-count">{String(active + 1).padStart(2, '0')} <span>/ {String(frames.length).padStart(2, '0')}</span></span>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Закрыть просмотр">Закрыть <span aria-hidden="true">×</span></button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current.src} alt={current.alt} loading="lazy" />
          <div className="hd-lightbox-bottom">
            <p>{current.title ? `${current.title} — ${current.caption}` : current.caption}</p>
          </div>
        </div>
      </dialog>
    </section>
  )
}
