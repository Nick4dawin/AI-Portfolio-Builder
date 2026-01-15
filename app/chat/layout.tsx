import { Navigation } from '@/components/Navigation'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'

export default function ChatLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/dashboard" className="text-xl font-bold">
                            Portfolio Builder
                        </Link>
                        <div className="flex items-center gap-4">
                            <Button asChild variant="ghost" size="sm">
                                <Link href="/dashboard">Back to Dashboard</Link>
                            </Button>
                            <UserButton afterSignOutUrl="/" />
                        </div>
                    </div>
                </div>
            </nav>
            {children}
        </>
    )
}

function Button({ asChild, variant, size, children }: any) {
    return <div className={`inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 px-3 ${variant === 'ghost' ? 'hover:bg-accent hover:text-accent-foreground' : ''}`}>{children}</div>
}
