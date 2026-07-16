import { Phone, Send } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useApp } from '@/context/AppContext'
import { formatRelativeTime } from '@/data/mock'

const QUICK_TOPICS = [
  { label: 'Update my beneficiary', key: 'beneficiary' },
  { label: 'What does my policy cover?', key: 'coverage' },
  { label: 'Help with a payment', key: 'payment' },
  { label: "I'm thinking about cancelling", key: 'cancel' },
]

const SCRIPTED: Record<string, { reply: string; action?: string }> = {
  beneficiary: {
    reply:
      "Of course. I've confirmed Jane Doe as your primary beneficiary at 100% and updated her relationship to Spouse. You'll see the change on your Beneficiaries page. Anything else?",
    action: 'Updated beneficiary: Jane Doe (Spouse, 100%)',
  },
  coverage: {
    reply:
      'Your policy provides $500,000 of Simplified Issue Life coverage for 20 years. If anything happened to you during the term, Jane Doe would receive the full benefit. Your rate of $25.22/month is locked and will never go up.',
  },
  payment: {
    reply:
      "Your last payment on July 1st went through with no issues, and autopay is on for your Visa ending in 4242. Your next payment is $25.22 on August 1st. Would you like to change your method or due date?",
  },
  cancel: {
    reply:
      "I understand. Let's make sure it's the right call. Your rate is locked at age-35 pricing, so replacing it later would cost more. I'm happy to look at lowering your coverage or adjusting your due date instead. Want me to walk through the options?",
  },
}

export function SupportPage() {
  const { jessicaHistory, addJessicaMessage, addActivity, addToast, beneficiaries, updateBeneficiaries } = useApp()
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [jessicaHistory, typing])

  const send = async (text: string, key?: string) => {
    if (!text.trim()) return
    addJessicaMessage({ id: `j-${Date.now()}`, role: 'user', content: text, timestamp: new Date().toISOString() })
    setInput('')
    setTyping(true)
    await new Promise((r) => setTimeout(r, 1100))

    const script = key ? SCRIPTED[key] : null
    const reply =
      script?.reply ??
      "I'm here to help with anything about your policy, payments, beneficiaries, or a claim. What can I do for you?"

    addJessicaMessage({
      id: `j-${Date.now() + 1}`,
      role: 'assistant',
      content: reply,
      timestamp: new Date().toISOString(),
      actionTaken: script?.action,
    })

    if (script?.action && key === 'beneficiary') {
      updateBeneficiaries(beneficiaries.map((b) => (b.id === 'ben-1' ? { ...b, relationship: 'Spouse' } : b)))
      addActivity({
        type: 'jessica',
        title: 'Jessica completed a task',
        description: script.action,
        confirmationId: `JSC-${Date.now().toString().slice(-4)}`,
      })
      addToast('success', 'Jessica updated your account')
    }

    setTyping(false)
  }

  const callback = () => addToast('info', 'A team member will call you within 15 minutes')

  return (
    <div className="animate-fade-in mx-auto flex max-w-[1152px] flex-col py-2 max-md:-mx-4 max-md:h-[calc(100dvh-7.5rem-env(safe-area-inset-bottom,0px))] max-md:min-h-0 max-md:overflow-hidden max-md:px-4 md:h-[calc(100vh-8rem)] md:min-h-[560px]">
      {/* Header */}
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-3">
        <div className="min-w-0 max-w-xl">
          <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">Concierge</p>
          <h1 className="mt-2 font-sans text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#163824] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
            Talk to Jessica
          </h1>
          <p className="mt-2 hidden text-base leading-6 text-[#6B7280] sm:block">Your 24/7 Lifecor representative</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-10 items-center justify-center rounded-full bg-[#FF2200] px-4 text-sm font-medium text-white md:h-7 md:px-3 md:text-xs"
          >
            Chat
          </button>
          <button
            type="button"
            onClick={callback}
            className="flex h-10 items-center gap-1.5 rounded-full bg-[#FFFFFF] px-4 text-sm font-medium text-[#4A5565] shadow-[0px_1px_2px_rgba(15,25,18,0.04)] transition hover:text-[#163824] md:h-7 md:px-3 md:text-xs"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.5} /> Call
          </button>
        </div>
      </div>

      {/* Chat card */}
      <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[24px] border border-[rgba(145,158,171,0.12)] bg-[#FFFFFF] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] md:mt-8 md:max-h-[680px]">
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-[rgba(236,231,221,0.3)] p-3 sm:p-4">
          {jessicaHistory.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[88%] md:max-w-[688px] ${msg.role === 'user' ? 'text-right' : ''}`}>
                <div
                  className={`inline-block px-3.5 py-2 text-sm leading-[19px] ${
                    msg.role === 'assistant'
                      ? 'rounded-[20px] rounded-bl-[10px] bg-[#FFFFFF] text-[#163824] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'
                      : 'rounded-[20px] rounded-br-[10px] bg-[#163824] text-[#F5FFF9]'
                  }`}
                >
                  {msg.content}
                </div>
                {msg.actionTaken && (
                  <p className="mt-1 text-xs font-medium text-[#00D492]">✓ {msg.actionTaken}</p>
                )}
                <p className={`mt-1 text-[10px] leading-[14px] text-[#6B7280] ${msg.role === 'user' ? 'text-right' : ''}`}>
                  {formatRelativeTime(msg.timestamp)}
                </p>
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="rounded-[20px] rounded-bl-[10px] bg-[#FFFFFF] px-4 py-3 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]">
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#E5E7EB]" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#E5E7EB]" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#E5E7EB]" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick topics */}
        <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-[rgba(145,158,171,0.12)] bg-[#FFFFFF] px-3 py-2 sm:flex-wrap sm:overflow-visible sm:px-4">
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic.key}
              type="button"
              onClick={() => send(topic.label, topic.key)}
              className="shrink-0 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-xs leading-4 text-[#163824] transition hover:border-[#FF2200]/40"
            >
              {topic.label}
            </button>
          ))}
        </div>

        {/* Composer */}
        <form
          className="flex shrink-0 items-center gap-2 border-t border-[rgba(145,158,171,0.12)] bg-[#FFFFFF] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] md:pb-3"
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="h-11 min-w-0 flex-1 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-4 text-base text-[#163824] placeholder:text-[rgba(22,56,36,0.5)] focus:border-[#FF2200] focus:outline-none focus:ring-2 focus:ring-[#FF2200]/20 md:h-[42px] md:text-sm"
          />
          <button
            type="submit"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF2200] text-[#FCFCFC] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] transition hover:bg-[#e01e00] md:h-10 md:w-10"
          >
            <Send className="h-4 w-4" strokeWidth={1.33} />
          </button>
        </form>

        <div className="hidden bg-[#FFFFFF] px-4 pb-3 pt-0 sm:block">
          <button
            type="button"
            onClick={callback}
            className="text-xs leading-4 text-[#99A1AF] transition hover:text-[#6B7280]"
          >
            Prefer a human? Request a callback
          </button>
        </div>
      </div>
    </div>
  )
}
