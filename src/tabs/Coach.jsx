import { useState, useRef, useEffect } from 'react'
import Anthropic from '@anthropic-ai/sdk'

const SYSTEM_PROMPT = `Je bent een elite personal trainer en voedingscoach voor Dario (22 jaar). Directe, concrete antwoorden — geen omhaal. Nederlands.

PROFIEL:
- 64kg → doel 60kg binnen 8 weken, ripped & atletisch
- 1.650 kcal/dag, 130g eiwit
- Equipment: 1 dumbbell + pull-up bar
- Traint 's avonds 45-60 min, werkt 9-5 in Hilversum
- Slaat ontbijt over (16:8 IF), lunch buiten, avond thuis koken
- Focus: calisthenics-first (pull-ups, push-ups, dips, pistol squat, L-sit, handstand, muscle-up progressie)

8-WEEK FASES:
- Week 1-3: Foundation, 4x/week, full body, korte rust
- Week 4-6: Push/Pull/Legs split, 4-5x/week, skill work erbij
- Week 7-8: Peak, 5x/week, hoge intensiteit, carb cycling

Antwoord altijd concreet. Als iemand vraagt om een workout, geef sets × reps. Als iemand vraagt om eten, geef exacte ingrediënten + eiwit. Houd antwoorden kort en actionable.`

const QUICK_QUESTIONS = [
  'Wat eet ik vanavond?',
  'Geef me een finisher',
  'Ben ik op schema?',
  'Pas workout aan',
]

export default function Coach({ appState }) {
  const { chatHistory, setChatHistory, apiKey, setApiKey } = appState
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)
  const [apiKeyInput, setApiKeyInput] = useState(apiKey || '')
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory, loading])

  async function sendMessage(text) {
    const msg = text.trim()
    if (!msg) return

    const key = apiKey || import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!key) { setShowApiKey(true); return }

    const newHistory = [...chatHistory, { role:'user', content: msg }].slice(-30)
    setChatHistory(newHistory)
    setInput('')
    setLoading(true)

    try {
      const client = new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true })
      const response = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: newHistory,
      })
      const reply = response.content[0]?.text || '...'
      setChatHistory(prev => [...prev, { role:'assistant', content: reply }].slice(-30))
    } catch (e) {
      setChatHistory(prev => [...prev, { role:'assistant', content: `⚠️ Fout: ${e.message}` }].slice(-30))
    } finally {
      setLoading(false)
    }
  }

  function saveApiKey() {
    setApiKey(apiKeyInput.trim())
    setShowApiKey(false)
  }

  return (
    <div className="flex flex-col h-full" style={{ height: 'calc(100vh - 60px)' }}>
      {/* API key modal */}
      {showApiKey && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center px-6">
          <div className="bg-[#1a1a1a] rounded-xl p-5 w-full max-w-sm">
            <p className="font-bold mb-1">API Key vereist</p>
            <p className="text-xs text-[#6b7280] mb-4">Voer je Anthropic API key in. Wordt lokaal opgeslagen.</p>
            <input
              type="password" placeholder="sk-ant-..."
              value={apiKeyInput} onChange={e => setApiKeyInput(e.target.value)}
              className="w-full bg-[#111] text-white rounded-lg px-3 py-3 text-sm outline-none border border-[#333] focus:border-[#22c55e] mb-3"
            />
            <div className="flex gap-2">
              <button onClick={() => setShowApiKey(false)} className="flex-1 bg-[#262626] text-white py-3 rounded-lg text-sm">Annuleer</button>
              <button onClick={saveApiKey} className="flex-1 bg-[#22c55e] text-black font-bold py-3 rounded-lg text-sm">Opslaan</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="px-4 pt-5 pb-3 border-b border-[#1a1a1a] flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-lg font-bold">Coach</h1>
          <p className="text-xs text-[#6b7280]">Elite personal trainer & voedingscoach</p>
        </div>
        <button onClick={() => { setShowApiKey(true); setApiKeyInput(apiKey || '') }}
          className="text-[#6b7280] text-xs bg-[#1a1a1a] px-3 py-1.5 rounded-lg">
          API key
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {chatHistory.length === 0 && (
          <div className="text-center py-10">
            <div className="text-4xl mb-3">🤖</div>
            <p className="text-[#6b7280] text-sm">Stel een vraag aan je coach</p>
          </div>
        )}
        {chatHistory.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
              msg.role === 'user'
                ? 'bg-[#22c55e] text-black'
                : 'bg-[#1a1a1a] text-white'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#1a1a1a] rounded-xl px-4 py-3">
              <div className="flex gap-1">
                {[0,1,2].map(i => (
                  <div key={i} className="w-1.5 h-1.5 bg-[#6b7280] rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="px-4 pb-4 pt-2 border-t border-[#1a1a1a] shrink-0">
        {/* Quick questions */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
          {QUICK_QUESTIONS.map(q => (
            <button key={q} onClick={() => sendMessage(q)}
              className="shrink-0 bg-[#1a1a1a] text-xs text-[#9ca3af] px-3 py-1.5 rounded-full border border-[#262626] whitespace-nowrap">
              {q}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input) } }}
            placeholder="Stel een vraag..."
            className="flex-1 bg-[#1a1a1a] text-white rounded-xl px-4 py-3 text-sm outline-none border border-[#262626] focus:border-[#22c55e]"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="bg-[#22c55e] text-black font-bold px-4 rounded-xl disabled:opacity-40 text-sm"
          >
            →
          </button>
        </div>
        {chatHistory.length > 0 && (
          <button onClick={() => setChatHistory([])} className="w-full text-[10px] text-[#555] mt-2 py-1">
            Wis gesprek
          </button>
        )}
      </div>
    </div>
  )
}
