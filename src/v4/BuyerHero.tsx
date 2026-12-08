'use client'

import { useEffect, useRef } from 'react'
import './buyerHero.css'

type BuyerHeroProps = {
  phone?: string | null
  priceFrom?: string
  heroImage?: string | null
  heroMobileImage?: string | null
  subtitle?: string | null
  atmosphere?: 'dawn' | 'clean' | null
}

/** Sunlit morning hero with real parallax-separated swaying maple & walnut foliage over clean sky. */
export default function BuyerHero({
  phone,
  priceFrom,
  heroImage,
  heroMobileImage,
  subtitle,
  atmosphere = 'dawn',
}: BuyerHeroProps) {
  const scene = useRef<HTMLElement>(null)
  const isClean = atmosphere === 'clean'
  const desktopSrc = heroImage || '/design/hero-house-morning.webp'
  const mobileSrc = heroMobileImage || heroImage || '/design/hero-house-morning-phone.webp'
  const hasCustomImage = Boolean(heroImage)
  useEffect(() => {
    const el = scene.current
    if (!el) return
    const update = () => {
      document.documentElement.classList.toggle('past-hero', el.getBoundingClientRect().top < -88)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      document.documentElement.classList.remove('past-hero')
    }
  }, [])

  const openMobileMenu = () => {
    document.querySelector<HTMLElement>('.v4-mnav__burger')?.click()
  }

  return (
    <section className={`buyer-hero${isClean ? ' buyer-hero--clean' : ''}`} id="top" ref={scene} aria-labelledby="buyer-hero-title">
      <div className="buyer-hero__landscape">
        <div className="buyer-hero__image">
          <picture>
            <source media="(max-width: 700px)" srcSet={mobileSrc} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="buyer-hero__base" src={desktopSrc} width="1920" height="1080" alt="Готовый кирпичный дом с зелёным участком и садом в утреннем солнце" fetchPriority="high" />
          </picture>
          {!hasCustomImage && (
            <div className="buyer-hero__canopy" aria-hidden="true">
              <div className="buyer-hero__bough buyer-hero__bough--left">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/design/hero-leaves-left.webp" width="800" height="580" alt="" decoding="async" />
              </div>
              <div className="buyer-hero__bough buyer-hero__bough--right">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/design/hero-leaves-right.webp" width="800" height="600" alt="" decoding="async" />
              </div>
            </div>
          )}
          {!isClean && <div className="buyer-hero__sunlight" aria-hidden="true" />}
        </div>
      </div>
      <div className="buyer-hero__veil" aria-hidden="true" />
      <header className="buyer-hero__nav">
        <a href="/v4" className="buyer-hero__brand" aria-label="Хороший дом — главная">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/v3/logo-white.svg" width="88" height="41" alt="" />
        </a>
        <nav aria-label="Навигация по сайту">
          <a href="#doma">Дома</a>
          <a href="/v4/poselki">Посёлки</a>
          <a href="/v4/ipoteka">Ипотека</a>
          <a href="/v4/o-kompanii">О компании</a>
        </nav>
        <div className="buyer-hero__nav-right">
          <a className="buyer-hero__contact" href={phone ? 'tel:' + phone.replace(/[^\d+]/g, '') : '/v4/kontakty'}>{phone || 'Контакты'}</a>
          <button type="button" className="buyer-hero__menu-btn" onClick={openMobileMenu} aria-label="Открыть меню">
            ☰
          </button>
        </div>
      </header>
      <h1 id="buyer-hero-title" className="buyer-hero__title">Хороший <em>дом</em></h1>
      <div className="buyer-hero__foot">
        <p>
          {subtitle?.trim() ? subtitle.trim() : (
            <>Готовые кирпичные дома с участком<br />в собственных посёлках</>
          )}
          {priceFrom && <span> · от {priceFrom}</span>}
        </p>
        <a className="buyer-hero__action" href="#doma">Выбрать дом <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  )
}
