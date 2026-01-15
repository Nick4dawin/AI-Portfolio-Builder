import { ChatInterface } from '@/components/ChatInterface'

export const dynamic = 'force-dynamic'

export default function ChatPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">AI Portfolio Assistant</h1>
            <p className="text-muted-foreground mb-8">
                Chat with our AI to generate content for your portfolio. We can help you write a compelling bio, document your projects, or detail your work experience.
            </p>
            <ChatInterface />
        </div>
    )
}
