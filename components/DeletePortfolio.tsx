/**
 * Delete Portfolio Component
 * 
 * Allows users to delete their entire portfolio with confirmation
 */

'use client'

import { useState } from 'react'
import { Trash2, AlertTriangle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

export function DeletePortfolio() {
    const [isDeleting, setIsDeleting] = useState(false)
    const [confirmText, setConfirmText] = useState('')
    const router = useRouter()

    const handleDelete = async () => {
        console.log('Delete function called, confirmText:', confirmText)
        if (confirmText !== 'DELETE') {
            console.log('Confirmation text does not match')
            return
        }

        setIsDeleting(true)
        try {
            console.log('Sending DELETE request to /api/portfolio/delete')
            const response = await fetch('/api/portfolio/delete', {
                method: 'DELETE',
            })

            console.log('Response status:', response.status)
            const data = await response.json()
            console.log('Response data:', data)

            if (response.ok) {
                toast.success('Portfolio deleted successfully!')
                // Hard refresh to dashboard to ensure clean state
                setTimeout(() => {
                    window.location.href = '/dashboard'
                }, 1000)
            } else {
                toast.error(`Failed to delete portfolio: ${data.error || 'Unknown error'}`)
            }
        } catch (error) {
            console.error('Delete error:', error)
            toast.error('An error occurred. Please try again.')
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <div className="border border-destructive/50 rounded-lg p-6 bg-destructive/5">
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-destructive" />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Danger Zone</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Permanently delete your portfolio and all associated data. This action cannot be undone.
                    </p>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Portfolio
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription className="space-y-4">
                                    <p>
                                        This will permanently delete your portfolio and remove all associated data including:
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 text-sm">
                                        <li>Profile information</li>
                                        <li>All projects</li>
                                        <li>Work experience</li>
                                        <li>Education history</li>
                                        <li>Skills</li>
                                        <li>Blog posts</li>
                                    </ul>
                                    <div className="mt-4">
                                        <label className="block text-sm font-medium mb-2">
                                            Type <span className="font-bold text-destructive">DELETE</span> to confirm:
                                        </label>
                                        <input
                                            type="text"
                                            value={confirmText}
                                            onChange={(e) => setConfirmText(e.target.value)}
                                            className="w-full px-3 py-2 border rounded-md"
                                            placeholder="DELETE"
                                        />
                                    </div>
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel onClick={() => setConfirmText('')}>
                                    Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={handleDelete}
                                    disabled={confirmText !== 'DELETE' || isDeleting}
                                    className="bg-destructive hover:bg-destructive/90"
                                >
                                    {isDeleting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Deleting...
                                        </>
                                    ) : (
                                        'Delete Everything'
                                    )}
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </div>
        </div>
    )
}
