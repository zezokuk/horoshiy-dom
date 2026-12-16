'use client'

import type { ComponentProps } from 'react'
import { EstateGenplan } from '@/v4/EstateGenplan'

export function DinskayaGenplan(props: Omit<ComponentProps<typeof EstateGenplan>, 'slug'>) {
  return <EstateGenplan {...props} slug="dinskaya" />
}
