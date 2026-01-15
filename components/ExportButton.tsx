'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Download, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

interface ExportButtonProps {
    username: string
}

export function ExportButton({ username }: ExportButtonProps) {
    const [isExporting, setIsExporting] = useState(false)
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
    const [error, setError] = useState<string>('')

    const handleExport = async () => {
        setIsExporting(true)
        setStatus('idle')
        setError('')

        try {
            const response = await fetch('/api/export', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Export failed')
            }

            // Get the ZIP file as a blob
            const blob = await response.blob()

            // Create download link
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `${username}-portfolio.zip`
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
            window.URL.revokeObjectURL(url)

            setStatus('success')
            setTimeout(() => setStatus('idle'), 3000)
        } catch (err) {
            console.error('Export error:', err)
            setError(err instanceof Error ? err.message : 'Unknown error')
            setStatus('error')
        } finally {
            setIsExporting(false)
        }
    }

    return (
        <div className="space-y-3">
            <Button
                onClick={handleExport}
                disabled={isExporting}
                className="w-full"
                size="lg"
            >
                {isExporting ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Exporting...
                    </>
                ) : (
                    <>
                        <Download className="mr-2 h-4 w-4" />
                        Export Portfolio
                    </>
                )}
            </Button>

            {status === 'success' && (
                <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                    <CheckCircle className="h-4 w-4" />
                    <span>Export successful! Download started.</span>
                </div>
            )}

            {status === 'error' && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                    <AlertCircle className="h-4 w-4" />
                    <span>Error: {error}</span>
                </div>
            )}

            {isExporting && (
                <div className="text-xs text-muted-foreground text-center">
                    <p>This may take a minute...</p>
                    <p>Downloading images and generating static site</p>
                </div>
            )}
        </div>
    )
}
