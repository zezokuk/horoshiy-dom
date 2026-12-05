'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { LeadForm } from '@/components/LeadForm'
import './promoPopup.css'

export type PromoPopupData = {
  id: number | string
  badge?: string | null
  title: string
  text?: string | null
  imageUrl?: string | null
  link?: string | null
  cta?: string | null
  delaySeconds: number
  cooldownHours: number
  displayStyle: 'corner' | 'modal'
  placement: 'all' | 'home' | 'catalog' | 'estates'
  ctaAction: 'form' | 'link'
}

type PromoPopupProps = {
  promo: PromoPopupData | null
  phone?: string | null
}

function matchesPlacement(pathname: string, placement: PromoPopupData['placement']): boolean {
  if (placement === 'all') return true
  if (placement === 'home') return pathname === '/v4' || pathname === '/v4/'
  if (placement === 'catalog') {
    return (
      pathname.startsWith('/v4/doma') ||
      pathname.startsWith('/v4/dom/') ||
      pathname.startsWith('/v4/proekty')
    )
  }
  if (placement === 'estates') {
    return pathname.startsWith('/v4/poselki') || pathname.startsWith('/v4/poselok/')
  }
  return true
}

export function PromoPopup({ promo, phone }: PromoPopupProps) {
  const pathname = usePathname() || '/v4'
  const [open, setOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)

  const storageKey = promo ? `hd_promo_dismiss_${promo.id}` : ''

  const dismiss = useCallback(() => {
    setOpen(false)
    setFormOpen(false)
    if (!promo || typeof window === 'undefined') return
    try {
      const hours = Math.max(1, promo.cooldownHours || 24)
      const expiresAt = Date.now() + hours * 3_600_000
      window.localStorage.setItem(storageKey, String(expiresAt))
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }, [promo, storageKey])

  useEffect(() => {
    if (!promo) return

    const params = new URLSearchParams(window.location.search)
    const previewNow = params.get('previewPromo') === '1'

    if (!previewNow) {
      if (!matchesPlacement(pathname, promo.placement)) return
      try {
        const saved = Number(window.localStorage.getItem(storageKey) || '0')
        if (saved > Date.now()) return
      } catch {
        // ignore storage read errors
      }
    }

    const delayMs = previewNow ? 200 : Math.max(0, promo.delaySeconds) * 1000
    const timer = window.setTimeout(() => {
      setOpen(true)
    }, delayMs)

    return () => window.clearTimeout(timer)
  }, [promo, pathname, storageKey])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, dismiss])

  if (!promo || !open) return null

  const isModal = promo.displayStyle === 'modal'
  const ctaLabel = promo.cta?.trim() || 'Узнать условия'
  const hasLink = promo.ctaAction === 'link' && Boolean(promo.link?.trim())

  return (
    <div
      className={`v4-promo ${isModal ? 'v4-promo--modal' : 'v4-promo--corner'}`}
      role="dialog"
      aria-modal={isModal ? 'true' : 'false'}
      aria-labelledby="v4-promo-title"
      ref={dialogRef}
    >
      {isModal && <div className="v4-promo__backdrop" onClick={dismiss} aria-hidden="true" />}
      <div className="v4-promo__card">
        <button
          type="button"
          className="v4-promo__close"
          onClick={dismiss}
          aria-label="Закрыть спецпредложение"
        >
          ✕
        </button>

        {promo.imageUrl && (
          <div className="v4-promo__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={promo.imageUrl} alt={promo.title} loading="lazy" />
          </div>
        )}

        <div className="v4-promo__body">
          {promo.badge && <span className="v4-promo__badge">{promo.badge}</span>}
          <h3 id="v4-promo-title" className="v4-promo__title">{promo.title}</h3>
          {promo.text && <p className="v4-promo__text">{promo.text}</p>}

          {!formOpen ? (
            <div className="v4-promo__actions">
              {hasLink ? (
                <a
                  href={promo.link!}
                  className="v4-promo__cta"
                  onClick={dismiss}
                >
                  {ctaLabel} <span aria-hidden>→</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="v4-promo__cta"
                  onClick={() => setFormOpen(true)}
                >
                  {ctaLabel} <span aria-hidden>→</span>
                </button>
              )}
            </div>
          ) : (
            <div className="v4-promo__form">
              <LeadForm
                light
                cta={ctaLabel}
                target={{
                  interest: 'buy',
                  context: `Спецпредложение: ${promo.title}`,
                  phone,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
