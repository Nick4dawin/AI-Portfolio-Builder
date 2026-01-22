'use client'

import { Button } from '@/components/ui/button'
import { Printer, Download } from 'lucide-react'

export function PrintButton() {
    return (
        <Button onClick={() => window.print()} className="gap-2">
            <Printer className="w-4 h-4" />
            Print / Save as PDF
        </Button>
    )
}
