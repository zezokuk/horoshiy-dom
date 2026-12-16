'use client'

import { goal } from '@/components/Metrika'

export function HousePlanJump({ code }: { code: string }) {
  return (
    <a
      className="hd-plan-jump"
      href="#plan"
      onClick={() => goal('house_plan_jump', { code })}
    >
      Планировка и 3D <span aria-hidden>↓</span>
    </a>
  )
}
