import { useState, useEffect, useRef } from 'react'
import { weekSchedule, sessionLabels, sessionDuration, exercises, circuits, skillMobility, warmup, cooldown, DAY_KEYS } from '../data/workoutData'

const NL_SHORT = ['Zo','Ma','Di','Wo','Do','Vr','Za']

export default function Training({ appState }) {
  const now = new Date()
  const todayIdx = now.getDay()
  const [selectedDay, setSelectedDay] = useState(todayIdx)
  const week = appState.currentWeek
  const schedule = weekSchedule[week] || weekSchedule[1]
  const dayKey = DAY_KEYS[selectedDay]
  const sessionType = schedule[dayKey] || 'rest'

  const [completed, setCompleted] = useState({})
  const [restTimer, setRestTimer] = useState(null)
  const [warmupOpen, setWarmupOpen] = useState(false)
  const [cooldownOpen, setCooldownOpen] = useState(false)
  const [done, setDone] = useState(false)

  const timerRef = useRef(null)

  function toggleSet(key) {
    setCompleted(p => ({ ...p, [key]: !p[key] }))
  }

  function startRest(secs) {
    if (timerRef.current) clearInterval(timerRef.current)
    setRestTimer({ secs, max: secs })
    timerRef.current = setInterval(() => {
      setRestTimer(prev => {
        if (!prev || prev.secs <= 1) {
          clearInterval(timerRef.current)
          beepAndVibrate()
          return null
        }
        return { ...prev, secs: prev.secs - 1 }
      })
    }, 1000)
  }

  function beepAndVibrate() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.connect(g); g.connect(ctx.destination)
      osc.frequency.value = 880
      g.gain.setValueAtTime(0.3, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
      osc.start(); osc.stop(ctx.currentTime + 0.3)
    } catch {}
    try { navigator.vibrate([200, 100, 200]) } catch {}
  }

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current) }, [])

  const isRest = sessionType === 'rest'
  const isCircuit = sessionType.startsWith('circuit_')
  const isSkillMobility = sessionType === 'skill_mobility'
  const exList = exercises[sessionType] || []

  if (isRest) {
    return (
      <div className="px-4 pt-5">
        <div className="flex gap-1.5 mb-5">
          {NL_SHORT.map((label, i) => {
            const sType = schedule[DAY_KEYS[i]] || 'rest'
            const isToday = i === todayIdx
            const isSelected = i === selectedDay
            return (
              <button
                key={i}
                onClick={() => { setSelectedDay(i); setCompleted({}); setDone(false) }}
                className={`flex-1 flex flex-col items-center py-2 rounded-lg transition-colors text-xs ${
                  isSelected
                    ? 'bg-[#22c55e] text-black font-bold'
                    : isToday
                    ? 'bg-[#0f2d1a] border border-[#22c55e44] text-[#22c55e]'
                    : 'bg-[#1a1a1a] text-[#6b7280]'
                }`}
              >
                <span>{label}</span>
                <span className="text-[8px] mt-0.5">{sType === 'rest' ? '—' : '💪'}</span>
              </button>
            )
          })}
        </div>
        <div className="text-center pt-10">
          <div className="text-5xl mb-4">😴</div>
          <h2 className="text-xl font-bold mb-2">Rustdag</h2>
          <p className="text-[#6b7280] text-sm">Geen training. Selecteer een andere dag om in te halen.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 pt-5 pb-6 relative">
      {/* Rest timer overlay */}
      {restTimer && (
        <RestTimerOverlay
          secs={restTimer.secs}
          max={restTimer.max}
          onSkip={() => { clearInterval(timerRef.current); setRestTimer(null) }}
          onChangeSecs={(s) => startRest(s)}
        />
      )}

      {/* Day selector */}
      <div className="flex gap-1.5 mb-5">
        {NL_SHORT.map((label, i) => {
          const sType = schedule[DAY_KEYS[i]] || 'rest'
          const isRest = sType === 'rest'
          const isToday = i === todayIdx
          const isSelected = i === selectedDay
          return (
            <button
              key={i}
              onClick={() => { setSelectedDay(i); setCompleted({}); setDone(false) }}
              className={`flex-1 flex flex-col items-center py-2 rounded-lg transition-colors text-xs ${
                isSelected
                  ? 'bg-[#22c55e] text-black font-bold'
                  : isToday
                  ? 'bg-[#0f2d1a] border border-[#22c55e44] text-[#22c55e]'
                  : 'bg-[#1a1a1a] text-[#6b7280]'
              }`}
            >
              <span>{label}</span>
              <span className="text-[8px] mt-0.5">{isRest ? '—' : '💪'}</span>
            </button>
          )
        })}
      </div>

      {/* Header */}
      <div className="mb-5">
        <p className="text-[#6b7280] text-xs uppercase tracking-wider mb-0.5">
          Week {week} — {selectedDay === todayIdx ? 'Vandaag' : NL_SHORT[selectedDay]}
        </p>
        <h1 className="text-xl font-bold">{sessionLabels[sessionType]}</h1>
        <p className="text-xs text-[#6b7280]">{sessionDuration[sessionType]}</p>
      </div>

      {/* Warm-up */}
      <Collapsible label="Warming-up" open={warmupOpen} onToggle={() => setWarmupOpen(v => !v)}>
        {warmup.map((e, i) => (
          <div key={i} className="flex justify-between py-2 border-b border-[#222] last:border-0 text-sm">
            <span>{e.name}</span><span className="text-[#6b7280]">{e.reps}</span>
          </div>
        ))}
      </Collapsible>

      {/* Circuit sessions */}
      {isCircuit && <CircuitView session={sessionType} onRest={startRest} />}

      {/* Skill + Mobility */}
      {isSkillMobility && <SkillMobilityView onRest={startRest} />}

      {/* Regular exercise sessions */}
      {!isCircuit && !isSkillMobility && exList.map(ex => (
        <ExerciseCard
          key={ex.id}
          ex={ex}
          pref={appState.bwPrefs[ex.id] || 'bw'}
          onTogglePref={(p) => appState.setBwPrefs(prev => ({ ...prev, [ex.id]: p }))}
          completed={completed}
          onToggleSet={toggleSet}
          onRest={startRest}
        />
      ))}

      {/* Cool-down */}
      <Collapsible label="Cool-down" open={cooldownOpen} onToggle={() => setCooldownOpen(v => !v)}>
        {cooldown.map((e, i) => (
          <div key={i} className="flex justify-between py-2 border-b border-[#222] last:border-0 text-sm">
            <span>{e.name}</span><span className="text-[#6b7280]">{e.reps}</span>
          </div>
        ))}
      </Collapsible>

      {/* Complete button */}
      {!done ? (
        <button
          onClick={() => { appState.logWorkout(sessionType); setDone(true) }}
          className="w-full mt-4 bg-[#22c55e] text-black font-bold py-4 rounded-xl text-sm"
        >
          Training Voltooid ✓
        </button>
      ) : (
        <div className="w-full mt-4 bg-[#0f2d1a] border border-[#22c55e] text-[#22c55e] font-bold py-4 rounded-xl text-sm text-center">
          ✓ Opgeslagen!
        </div>
      )}
    </div>
  )
}

function ExerciseCard({ ex, pref, onTogglePref, completed, onToggleSet, onRest }) {
  const variant = pref === 'db' ? ex.db : ex.bw
  const isDbAvail = ex.db && ex.db !== '—'
  const sets = ex.sets

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-4 mb-3">
      <div className="flex items-start justify-between mb-1">
        <div className="flex-1 min-w-0 pr-2">
          <p className="font-semibold text-sm">{ex.name}</p>
          <p className="text-[#6b7280] text-xs mt-0.5">{ex.cue}</p>
        </div>
        {isDbAvail && (
          <div className="flex bg-[#111] rounded-lg overflow-hidden shrink-0">
            {['bw','db'].map(p => (
              <button key={p} onClick={() => onTogglePref(p)}
                className={`px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${pref===p ? 'bg-[#22c55e] text-black' : 'text-[#666]'}`}>
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
      {variant && variant !== '—' && (
        <p className="text-xs text-[#22c55e] mb-2">→ {variant}</p>
      )}
      <div className="flex items-center justify-between mt-2">
        <p className="text-xs text-[#6b7280]">{sets} × {ex.reps}</p>
        <div className="flex gap-2">
          {Array.from({length: sets}).map((_, i) => {
            const key = `${ex.id}_${i}`
            return (
              <button key={i} onClick={() => onToggleSet(key)}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${completed[key] ? 'bg-[#22c55e] text-black' : 'bg-[#262626] text-[#666]'}`}>
                {i+1}
              </button>
            )
          })}
        </div>
      </div>
      <button
        onClick={() => onRest(ex.rest || 45)}
        className="mt-3 w-full bg-[#111] text-[#9ca3af] text-xs py-2 rounded-lg"
      >
        ⏱ Start rust ({ex.rest || 45}s)
      </button>
    </div>
  )
}

function CircuitView({ session, onRest }) {
  const c = circuits[session]
  const [round, setRound] = useState(1)
  if (!c) return null

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold">{c.rounds} rondes · {c.workSec ? `${c.workSec}s werk / ${c.restSec}s rust` : `${c.restSec}s rust`}</p>
        <div className="flex items-center gap-2 text-xs text-[#6b7280]">
          Ronde:
          <button onClick={() => setRound(r => Math.max(1, r-1))} className="bg-[#262626] w-7 h-7 rounded-lg">−</button>
          <span className="text-white font-bold w-4 text-center">{round}</span>
          <button onClick={() => setRound(r => Math.min(c.rounds, r+1))} className="bg-[#262626] w-7 h-7 rounded-lg">+</button>
        </div>
      </div>
      {c.exercises.map((ex, i) => (
        <div key={i} className="bg-[#1a1a1a] rounded-xl p-3.5 mb-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-[#22c55e] font-bold text-sm w-5">{i+1}</span>
            <span className="text-sm">{ex}</span>
          </div>
          {c.workSec && <span className="text-xs text-[#6b7280]">{c.workSec}s</span>}
        </div>
      ))}
      <button onClick={() => onRest(c.restSec)} className="w-full mt-2 bg-[#111] text-[#9ca3af] text-xs py-2.5 rounded-lg">
        ⏱ Start rust ({c.restSec}s)
      </button>
    </div>
  )
}

function SkillMobilityView({ onRest }) {
  return (
    <div>
      <p className="text-xs text-[#6b7280] uppercase tracking-wider mb-3">Skill blok (20 min)</p>
      {skillMobility.skill.map((e, i) => (
        <div key={i} className="bg-[#1a1a1a] rounded-xl p-3.5 mb-2 flex justify-between items-center">
          <span className="text-sm font-medium">{e.name}</span>
          <span className="text-xs text-[#6b7280]">{e.sets}×{e.reps}</span>
        </div>
      ))}
      <p className="text-xs text-[#6b7280] uppercase tracking-wider mt-5 mb-3">Mobility (10 min)</p>
      {skillMobility.mobility.map((e, i) => (
        <div key={i} className="bg-[#1a1a1a] rounded-xl p-3.5 mb-2 flex justify-between items-center">
          <span className="text-sm font-medium">{e.name}</span>
          <span className="text-xs text-[#6b7280]">{e.duration}</span>
        </div>
      ))}
    </div>
  )
}

function Collapsible({ label, open, onToggle, children }) {
  return (
    <div className="mb-3">
      <button onClick={onToggle} className="w-full flex items-center justify-between bg-[#1a1a1a] px-4 py-3 rounded-xl text-sm font-semibold">
        <span>{label}</span>
        <span className="text-[#6b7280]">{open ? '▲' : '▼'}</span>
      </button>
      {open && <div className="bg-[#111] rounded-b-xl px-4 py-2 -mt-2 pt-4">{children}</div>}
    </div>
  )
}

const REST_PRESETS = [30, 45, 60, 90]

function RestTimerOverlay({ secs, max, onSkip, onChangeSecs }) {
  const pct = secs / max
  const r = 80
  const circ = 2 * Math.PI * r
  const dash = circ * pct

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center px-6">
      <p className="text-[#6b7280] text-xs uppercase tracking-widest mb-8">Rust</p>

      {/* Preset buttons */}
      <div className="flex gap-3 mb-8">
        {REST_PRESETS.map(s => (
          <button key={s} onClick={() => onChangeSecs(s)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${max===s ? 'bg-[#22c55e] text-black' : 'bg-[#1a1a1a] text-white'}`}>
            {s}s
          </button>
        ))}
      </div>

      {/* Circle */}
      <div className="relative flex items-center justify-center mb-8">
        <svg width="200" height="200" className="-rotate-90">
          <circle cx="100" cy="100" r={r} fill="none" stroke="#1a1a1a" strokeWidth="8" />
          <circle cx="100" cy="100" r={r} fill="none" stroke="#22c55e" strokeWidth="8"
            strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" className="transition-all duration-1000" />
        </svg>
        <div className="absolute text-center">
          <span className="text-5xl font-bold tabular-nums">{secs}</span>
          <p className="text-[#6b7280] text-xs mt-1">seconden</p>
        </div>
      </div>

      <button onClick={onSkip} className="bg-[#1a1a1a] text-[#9ca3af] px-8 py-3 rounded-xl text-sm">
        Overslaan →
      </button>
    </div>
  )
}
