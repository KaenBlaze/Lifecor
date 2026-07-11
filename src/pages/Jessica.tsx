import { Bot, Phone, Send, User } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useApp } from '@/context/AppContext'
import { formatRelativeTime } from '@/data/mock'

const QUICK_ACTIONS = [
  { label: 'Update my beneficiary', key: 'beneficiary' },
  { label: 'Why did my payment fail?', key: 'payment' },
  { label: 'What does my policy cover?', key: 'coverage' },
  { label: "I'm thinking about cancelling", key: 'cancel' },
]

const SCRIPTED: Record<string, { reply: string; action?: string }> = {
  beneficiary: {
    reply:
      "I'd be happy to help update your beneficiary. I've updated Jane Doe's relationship to Spouse and confirmed her as your primary beneficiary at 100%. The change is now reflected in your account.",
    action: 'Updated beneficiary: Jane Doe (Spouse, 100%)',
  },
  payment: {
    reply:
      "Your last payment on July 1st was processed successfully. I don't see any failed payments on your account. Your Visa ending in 4242 is active with autopay enabled.",
  },
  coverage: {
    reply:
      'Your POL-1001 policy provides $500,000 in Simplified Issue Life coverage for 20 years. If you pass away during the term, Jane Doe receives the full benefit. Your rate of $25.22/month is locked and will never increase.',
  },
  cancel: {
    reply:
      "I understand you're considering cancelling. Your rate is locked at age-35 pricing. A new policy later would cost more. Would you like me to walk through your options, or connect you with our retention team?",
  },
}

export function JessicaPage() {
  const { jessicaHistory, addJessicaMessage, addActivity, addToast, beneficiaries, updateBeneficiaries } =
    useApp()
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<'chat' | 'call'>('chat')
  const [typing, setTyping] = useState(false)
  const [callActive, setCallActive] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [jessicaHistory, typing])

  const sendMessage = async (text: string, key?: string) => {
    if (!text.trim()) return

    addJessicaMessage({
      id: `j-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    })

    setTyping(true)
    await new Promise((r) => setTimeout(r, 1200))

    const script = key ? SCRIPTED[key] : null
    const reply =
      script?.reply ??
      "I'm here to help with your policy, beneficiaries, payments, or coverage questions. What would you like to know?"

    addJessicaMessage({
      id: `j-${Date.now() + 1}`,
      role: 'assistant',
      content: reply,
      timestamp: new Date().toISOString(),
      actionTaken: script?.action,
    })

    if (script?.action) {
      if (key === 'beneficiary') {
        const updated = beneficiaries.map((b) =>
          b.id === 'ben-1' ? { ...b, relationship: 'Spouse' } : b,
        )
        updateBeneficiaries(updated)
      }

      addActivity({
        type: 'jessica',
        title: 'Jessica completed a task',
        description: script.action,
        confirmationId: `JSC-${Date.now().toString().slice(-4)}`,
      })
      addToast('success', 'Jessica updated your account')
    }

    setTyping(false)
    setInput('')
  }

  const startCall = () => {
    setMode('call')
    setCallActive(true)
    sendMessage('Hi Jessica, I need some help.', undefined)
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col animate-fade-in md:h-[calc(100vh-6rem)]">
      <div className="mb-4 flex items-center justify-between gap-4">
        <PageHeader
          className="mb-0"
          title="Talk to Jessica"
          description="Your 24/7 Lifecor representative"
        />
        <div className="flex gap-2">
          <button
            onClick={() => setMode('chat')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${mode === 'chat' ? 'bg-lifecor-orange text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            Chat
          </button>
          <button
            onClick={startCall}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${mode === 'call' ? 'bg-lifecor-orange text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            <Phone className="mr-1 inline h-3 w-3" />
            Call
          </button>
        </div>
      </div>

      {mode === 'call' && callActive && (
        <Card className="mb-4 border-lifecor-orange/20 bg-orange-50/30">
          <div className="flex items-center gap-4">
            <div className="flex h-12 items-end gap-0.5">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 rounded-full bg-lifecor-orange"
                  style={{
                    height: `${12 + Math.sin(i * 0.8) * 10}px`,
                    animation: `pulse-soft ${0.8 + i * 0.1}s ease-in-out infinite`,
                  }}
                />
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Live call with Jessica</p>
              <p className="text-xs text-gray-500">Transcript below</p>
            </div>
          </div>
        </Card>
      )}

      <Card className="flex flex-1 flex-col overflow-hidden p-0">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 md:p-6">
          {jessicaHistory.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  msg.role === 'assistant' ? 'bg-lifecor-orange' : 'bg-gray-200'
                }`}
              >
                {msg.role === 'assistant' ? (
                  <Bot className="h-4 w-4 text-white" />
                ) : (
                  <User className="h-4 w-4 text-gray-600" />
                )}
              </div>
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'text-right' : ''}`}>
                <div
                  className={`inline-block rounded-2xl px-4 py-2.5 text-sm ${
                    msg.role === 'assistant'
                      ? 'rounded-tl-sm bg-gray-100 text-gray-800'
                      : 'rounded-tr-sm bg-lifecor-navy text-white'
                  }`}
                >
                  {msg.content}
                </div>
                {msg.actionTaken && (
                  <p className="mt-1 text-xs font-medium text-lifecor-success">
                    ✓ {msg.actionTaken}
                  </p>
                )}
                <p className="mt-1 text-[10px] text-gray-400">
                  {formatRelativeTime(msg.timestamp)}
                </p>
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lifecor-orange">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-gray-100 px-4 py-3">
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-gray-100 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.key}
                onClick={() => sendMessage(action.label, action.key)}
                className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 transition hover:border-lifecor-orange hover:text-lifecor-orange"
              >
                {action.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
              placeholder="Type a message..."
              className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-lifecor-orange focus:outline-none focus:ring-2 focus:ring-lifecor-orange/20"
            />
            <Button onClick={() => sendMessage(input)}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <button
            onClick={() => addToast('info', 'A team member will call you within 15 minutes')}
            className="mt-3 text-xs text-gray-400 hover:text-lifecor-orange"
          >
            Prefer a human? Request a callback
          </button>
        </div>
      </Card>
    </div>
  )
}
