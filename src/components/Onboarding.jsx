import { useState } from 'react'

export default function Onboarding({ onDone }) {
  const [selected, setSelected] = useState(1)

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 bg-[#0a0a0a]">
      <div className="w-full max-w-sm">
        <div className="text-4xl mb-3 text-center">💪</div>
        <h1 className="text-2xl font-bold text-center mb-1">Coach Dario</h1>
        <p className="text-[#6b7280] text-center text-sm mb-8">Jouw 8-weken fitness plan</p>

        <div className="bg-[#1a1a1a] rounded-xl p-5 mb-4">
          <p className="text-sm text-[#9ca3af] mb-4">In welke week van het 8-weken schema zit je?</p>
          <div className="grid grid-cols-4 gap-2">
            {[1,2,3,4,5,6,7,8].map(w => (
              <button
                key={w}
                onClick={() => setSelected(w)}
                className={`py-3 rounded-lg text-sm font-semibold transition-colors ${
                  selected === w
                    ? 'bg-[#22c55e] text-black'
                    : 'bg-[#262626] text-white'
                }`}
              >
                Week {w}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#1a1a1a] rounded-xl p-4 mb-6 text-xs text-[#6b7280]">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[#22c55e]">●</span>
            <span>Week 1–3: Foundation — 4x/week</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-yellow-400">●</span>
            <span>Week 4–6: Push/Pull/Legs split</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-400">●</span>
            <span>Week 7–8: Peak intensity</span>
          </div>
        </div>

        <button
          onClick={() => onDone(selected)}
          className="w-full bg-[#22c55e] text-black font-bold py-4 rounded-xl text-base"
        >
          Start met week {selected} →
        </button>
      </div>
    </div>
  )
}
