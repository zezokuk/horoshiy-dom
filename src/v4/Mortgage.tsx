'use client'

/**
 * v4 · «Ипотека» в конце главной: выбираете дом из каталога и первый взнос — видите кредит и платёж в месяц
 * по семейной ипотеке. Ставка, срок, минимальный взнос и лимит — из админки («Компания → Семейная ипотека»),
 * формула — та же annuity, что на странице дома. Это прикидка: точные условия даёт банк, так и написано.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { goal } from '@/components/Metrika'
import { annuity } from '@/lib/format'

export type MortgageHouse = { code: string; label: string; price: number }
type Family = { rate: number; years: number; minDown: number; limit: number }

const rub = (v: number) => `${Math.round(v).toLocaleString('ru-RU')} ₽`
const mln = (v: number) => `${(v / 1e6).toLocaleString('ru-RU', { maximumFractionDigits: 2 })} млн ₽`

function useAnimatedNumber(target: number, durationMs = 240) {
  const [display, setDisplay] = useState(target)
  const currentRef = useRef(target)
  const mounted = useRef(false)

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      currentRef.current = target
      setDisplay(target)
      return
    }
    const reduced = typeof window !== 'undefined' && (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('no-motion')
    )
    if (reduced || Math.abs(target - currentRef.current) < 1) {
      currentRef.current = target
      setDisplay(target)
      return
    }
    const from = currentRef.current
    const start = performance.now()
    let raf = 0
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      const val = from + (target - from) * eased
      currentRef.current = val
      setDisplay(val)
      if (t < 1) raf = requestAnimationFrame(step)
      else {
        currentRef.current = target
        setDisplay(target)
      }
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, durationMs])

  return display
}

export function Mortgage({ houses, family }: { houses: MortgageHouse[]; family: Family }) {
  const [code, setCode] = useState(houses[0]?.code ?? '')
  const sentCalc = useRef(false)
  const trackCalc = () => {
    if (!sentCalc.current) {
      sentCalc.current = true
      goal('v4_mortgage_calc')
    }
  }
  const house = houses.find((h) => h.code === code) ?? houses[0]
  const price = house?.price ?? 0
  // с лимитом кредита дорогому дому нужен взнос больше минимального
  const need = price ? Math.max(family.minDown, Math.ceil(((price - family.limit) / price) * 100)) : family.minDown
  const [share, setShare] = useState(need)
  const down = Math.max(need, Math.min(90, share))
  const credit = price * (1 - down / 100)
  const pay = useMemo(() => annuity(credit, family.rate, family.years), [credit, family.rate, family.years])
  const smoothPay = useAnimatedNumber(pay)
  const smoothCredit = useAnimatedNumber(credit)
  if (!house) return null

  return (
    <div className="v4-mort">
      <div className="v4-mort__in">
        <label htmlFor="v4-mort-house">Дом из каталога</label>
        <select id="v4-mort-house" value={code} onChange={(e) => { setCode(e.target.value); setShare(0); trackCalc() }}>
          {houses.map((h) => <option key={h.code} value={h.code}>{h.label} — {mln(h.price)}</option>)}
        </select>
        <label htmlFor="v4-mort-down">Первый взнос: <b>{down} %</b> · {rub(price * down / 100)}</label>
        <div className="v4-mort__presets" role="group" aria-label="Быстрый выбор первого взноса">
          {[20, 30, 50, 70].map((pct) => (
            <button
              key={pct}
              type="button"
              className={`v4-mort__preset${down === Math.max(need, pct) ? ' is-active' : ''}`}
              disabled={pct < need}
              onClick={() => { setShare(pct); trackCalc() }}
            >
              {pct}%
            </button>
          ))}
        </div>
        <input id="v4-mort-down" type="range" min={need} max={90} step={1} value={down} onChange={(e) => { setShare(Number(e.target.value)); trackCalc() }} />
        <p className="v3-note">
          {need > family.minDown
            ? `Минимальный взнос по программе — ${family.minDown} %, но кредит не больше ${mln(family.limit)}, поэтому для этого дома взнос от ${need} %.`
            : `Минимальный взнос по программе — ${family.minDown} %.`}
        </p>
      </div>
      <div className="v4-mort__out" aria-live="polite">
        <p className="v4-mort__label">Платёж в месяц, примерно</p>
        <p className="v4-mort__pay">{rub(smoothPay)}</p>
        <dl>
          <div><dt>Кредит</dt><dd>{rub(smoothCredit)}</dd></div>
          <div><dt>Ставка</dt><dd>{family.rate.toLocaleString('ru-RU')} %</dd></div>
          <div><dt>Срок</dt><dd>{family.years} лет</dd></div>
        </dl>
        <a href="#evf-form" className="v4-mort__cta">
          <span>Обсудить ипотеку на показе</span>
          <span aria-hidden>→</span>
        </a>
        <p className="v3-note">Расчёт по семейной ипотеке 6%, предварительный. Поможем подобрать программу под ваш случай: Семейная 6%, IT-ипотека, Сельская, Военная и материнский капитал в первый взнос.</p>
      </div>
    </div>
  )
}
