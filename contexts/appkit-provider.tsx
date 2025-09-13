'use client'

import { type ReactNode } from 'react'
import { AppKitProvider as ReownAppKitProvider } from '@reown/appkit/react'
import { modal } from '@/config/appkit'

interface AppKitProviderProps {
  children: ReactNode
}

export default function AppKitProvider({ children }: AppKitProviderProps) {
  return (
    <ReownAppKitProvider modal={modal}>
      {children}
    </ReownAppKitProvider>
  )
}