'use client'

import { ClerkProvider as ClerkProviderPrimitive } from '@clerk/nextjs'
import React from 'react'

export function ClerkProvider({ children }: { children: React.ReactNode }) {
    // Type cast to handle Clerk v6 async type issue
    const Provider = ClerkProviderPrimitive as any
    return <Provider>{children}</Provider>
}
