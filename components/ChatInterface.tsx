'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Send, User, Bot, Loader2, Save, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

interface Message {
    role: 'user' | 'assistant'
    content: string
}

export function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState('')
    const [isLoading, setIsLoading] = useState(true) // Start loading immediately
    const [isSaving, setIsSaving] = useState(false)
    const [saved, setSaved] = useState(false)
    const [hasInitialized, setHasInitialized] = useState(false)
    const scrollRef = useRef<HTMLDivElement>(null)
    const router = useRouter()

    useEffect(() => {
        // Auto-trigger welcome message
        if (!hasInitialized && messages.length === 0) {
            const initChat = async () => {
                setHasInitialized(true)
                try {
                    // Send a hidden "system" trigger to get the AI to analyze the profile
                    const response = await fetch('/api/chat', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            messages: [{ role: 'user', content: "Analyze my current portfolio context and give me a brief, one-sentence specific recommendation or question to improve it. Be friendly." }]
                        })
                    })

                    if (!response.ok) throw new Error('Failed to init chat')

                    const data = await response.json()
                    setMessages([{ role: 'assistant', content: data.content }])
                } catch (error) {
                    console.error("Init chat error:", error)
                    // Fallback if API fails
                    setMessages([{ role: 'assistant', content: "Hi! I'm your AI portfolio assistant. How can I help you today?" }])
                } finally {
                    setIsLoading(false)
                }
            }
            initChat()
        }
    }, [hasInitialized, messages.length])

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages, isLoading])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!input.trim() || isLoading) return

        const newMessage: Message = { role: 'user', content: input }
        setMessages(prev => [...prev, newMessage])
        setInput('')
        setIsLoading(true)

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: [...messages, newMessage] })
            })

            if (!response.ok) throw new Error('Failed to send message')

            const data = await response.json()
            setMessages(prev => [...prev, data])
            setSaved(false) // Reset save state on new interaction
        } catch (error) {
            console.error(error)
        } finally {
            setIsLoading(false)
        }
    }

    const handleSave = async () => {
        if (messages.length < 3) return // Don't save empty chats
        setIsSaving(true)
        try {
            const response = await fetch('/api/chat/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages })
            })

            if (!response.ok) throw new Error('Failed to save')

            setSaved(true)
            router.refresh()
        } catch (error) {
            console.error('Error saving portfolio:', error)
            alert('Failed to save portfolio. Please try again.')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className="flex flex-col h-[600px] border rounded-xl overflow-hidden bg-background shadow-lg">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={cn(
                            "flex gap-3 max-w-[85%]",
                            message.role === 'user' ? "ml-auto flex-row-reverse" : ""
                        )}
                    >
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                            message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted"
                        )}>
                            {message.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </div>
                        <div className={cn(
                            "p-3 rounded-lg text-sm shadow-sm",
                            message.role === 'user' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground border"
                        )}>
                            {message.content}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-3 max-w-[85%]">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-muted border">
                            <Bot className="w-4 h-4" />
                        </div>
                        <div className="p-3 rounded-lg bg-muted flex items-center border">
                            <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                        </div>
                    </div>
                )}
                <div ref={scrollRef} />
            </div>

            {/* Controls */}
            <div className="border-t bg-muted/20 p-4">
                <div className="flex justify-end mb-2">
                    {messages.length > 2 && (
                        <Button
                            variant={saved ? "outline" : "secondary"}
                            size="sm"
                            onClick={handleSave}
                            disabled={isSaving || saved}
                            className={saved ? "text-green-600 border-green-200 bg-green-50" : ""}
                        >
                            {isSaving ? (
                                <><Loader2 className="w-3 h-3 mr-2 animate-spin" /> Saving...</>
                            ) : saved ? (
                                <><Check className="w-3 h-3 mr-2" /> Saved to Portfolio</>
                            ) : (
                                <><Save className="w-3 h-3 mr-2" /> Save to Portfolio</>
                            )}
                        </Button>
                    )}
                </div>
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message... (2 credits per message)"
                        disabled={isLoading}
                        className="flex-1 px-4 py-2 rounded-md border border-input bg-background text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                    <Button type="submit" disabled={isLoading || !input.trim()}>
                        <Send className="w-4 h-4" />
                    </Button>
                </form>
            </div>
        </div>
    )
}
