import { useState } from 'react'
import { weekSchedule, DAY_KEYS } from '../data/workoutData'

const SKILL_STEPS = {
  muscle_up:  ['Explosive pull-up ×5', 'Jumping muscle-up ×5', 'Kipping muscle-up ×3', 'Strict muscle-up ×1', 'Strict muscle-up ×5'],
  handstand:  ['Wall hold 30s', 'Wall hold 60s', 'Kick-up met controle', 'Freestand 5s', 'Freestand 15s'],
  l_sit:      ['Tuck hold 10s', 'Tuck hold 30s', 'One leg extended 10s', 'L-sit 5s', 'L-sit 15s'],
  pistol:     ['Geassisteerde pistol', 'Box pistol', 'Pistol met gewicht omhoog', 'Pistol squat ×3/been', 'Pistol squat ×8/been'],
}
const SKILL_LABELS = { muscle_up:'Muscle-up', handstand:'Handstand', l_sit:'L-sit', pistol:'Pistol Squat' }

export default function Progressie({ appState }) {
  const [weightInput, setWeightInput] = useState('')
  const [prInput, setPrInput] = useState({ pullups:'', pushups:'' })
  const { weight, setWeight, prs, setPrs, skills, setSkills, currentWeek, log } = appState

  function addWeight() {
    const kg = parseFloat(weightInput)
    if (isNaN(kg)) return
    const date = new Date().toISOString().split('T')[0]
    setWeight(prev => {
      const filtered = prev.filter(e => e.date !== date)
      return [...filtered, { date, kg }].slice(-56) // 8 weeks
    })
    setWeightInput('')
  }

  function savePR(type) {
    const val = parseInt(prInput[type])
    if (isNaN(val)) return
    const date = new Date().toISOString().split('T')[0]
    setPrs(prev => ({ ...prev, [type]: { val, date } }))
    setPrInput(p => ({ ...p, [type]: '' }))
  }

  function toggleSkillStep(skill, idx) {
    const current = skills[skill] || 0
    setSkills(prev => ({ ...prev, [skill]: idx === current - 1 ? current - 1 : idx + 1 }))
  }

  // Build 8-week training grid
  const today = new Date().toISOString().split('T')[0]
  const logDates = new Set(log.map(e => e.date))

  function getWeekGrid() {
    const rows = []
    const now = new Date()
    for (let w = 1; w <= 8; w++) {
      const days = []
      const sched = weekSchedule[w] || weekSchedule[1]
      for (let d = 0; d < 7; d++) {
        const dayKey = DAY_KEYS[d]
        const isTraining = sched[dayKey] && sched[dayKey] !== 'rest'
        days.push({ dayKey, isTraining })
      }
      const expected = days.filter(d => d.isTraining).length
      rows.push({ week: w, days, expected })
    }
    return rows
  }

  const weekGrid = getWeekGrid()
  const currentKg = weight.length > 0 ? weight[weight.length - 1].kg : null
  const weightPoints = weight.slice(-20)

  return (
    <div className="px-4 pt-5 pb-6">
      <h1 className="text-xl font-bold mb-5">Progressie</h1>

      {/* Weight tracker */}
      <Section title="Gewicht">
        <div className="flex gap-2 mb-4">
          <input
            type="number" step="0.1" placeholder="kg"
            value={weightInput} onChange={e => setWeightInput(e.target.value)}
            className="flex-1 bg-[#111] text-white rounded-lg px-3 py-3 text-sm outline-none border border-[#262626] focus:border-[#22c55e]"
          />
          <button onClick={addWeight} className="bg-[#22c55e] text-black font-bold px-4 rounded-lg text-sm">
            Opslaan
          </button>
        </div>

        {currentKg && (
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold">{currentKg}</span>
            <span className="text-[#6b7280]">kg</span>
            <span className="text-xs text-[#6b7280] ml-auto">Doel: <span className="text-[#22c55e]">60 kg</span></span>
          </div>
        )}

        {weightPoints.length >= 2 && <WeightChart points={weightPoints} />}
        {weightPoints.length < 2 && (
          <p className="text-xs text-[#6b7280] text-center py-4">Log minimaal 2 metingen voor de grafiek</p>
        )}
      </Section>

      {/* Week training grid */}
      <Section title="Trainingen">
        <div className="space-y-1.5">
          {weekGrid.map(row => (
            <div key={row.week} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${row.week === currentWeek ? 'bg-[#0f2d1a] border border-[#22c55e33]' : 'bg-[#111]'}`}>
              <span className={`text-xs font-semibold w-14 ${row.week === currentWeek ? 'text-[#22c55e]' : 'text-[#6b7280]'}`}>
                Week {row.week}
              </span>
              <div className="flex gap-1">
                {row.days.map((d, i) => (
                  <div key={i} className={`w-5 h-5 rounded-sm ${d.isTraining ? 'bg-[#22c55e33] border border-[#22c55e44]' : 'bg-[#1a1a1a]'}`} />
                ))}
              </div>
              <span className="text-[10px] text-[#6b7280] ml-auto">{row.expected}×/week</span>
            </div>
          ))}
        </div>
      </Section>

      {/* PR tracker */}
      <Section title="Personal Records">
        {[
          { key:'pullups', label:'Max Pull-ups', icon:'🏋️' },
          { key:'pushups', label:'Max Push-ups', icon:'💪' },
        ].map(({ key, label, icon }) => (
          <div key={key} className="mb-4 last:mb-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{icon} {label}</span>
              {prs[key] && (
                <span className="text-[#22c55e] font-bold text-sm">{prs[key].val} reps</span>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="number" placeholder="reps"
                value={prInput[key]} onChange={e => setPrInput(p => ({ ...p, [key]: e.target.value }))}
                className="flex-1 bg-[#111] text-white rounded-lg px-3 py-2.5 text-sm outline-none border border-[#262626] focus:border-[#22c55e]"
              />
              <button onClick={() => savePR(key)} className="bg-[#1a1a1a] text-white px-4 rounded-lg text-xs font-semibold border border-[#333]">
                Sla op
              </button>
            </div>
            {prs[key] && (
              <p className="text-[10px] text-[#6b7280] mt-1">Vorige: {prs[key].val} reps op {prs[key].date}</p>
            )}
          </div>
        ))}
      </Section>

      {/* Skill progressie */}
      <Section title="Skill Progressie">
        {Object.entries(SKILL_STEPS).map(([skill, steps]) => (
          <div key={skill} className="mb-5 last:mb-0">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold">{SKILL_LABELS[skill]}</p>
              <p className="text-xs text-[#6b7280]">{skills[skill] || 0}/{steps.length}</p>
            </div>
            <div className="h-1.5 bg-[#262626] rounded-full mb-3">
              <div className="h-full bg-[#22c55e] rounded-full transition-all"
                style={{ width: `${((skills[skill] || 0) / steps.length) * 100}%` }} />
            </div>
            <div className="space-y-1.5">
              {steps.map((step, i) => {
                const unlocked = i < (skills[skill] || 0)
                return (
                  <button
                    key={i}
                    onClick={() => toggleSkillStep(skill, i)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-colors ${unlocked ? 'bg-[#0f2d1a]' : 'bg-[#111]'}`}
                  >
                    <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs shrink-0 ${unlocked ? 'bg-[#22c55e] border-[#22c55e] text-black' : 'border-[#333] text-[#555]'}`}>
                      {unlocked ? '✓' : i+1}
                    </span>
                    <span className={`text-xs ${unlocked ? 'text-[#22c55e]' : 'text-[#6b7280]'}`}>{step}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </Section>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="bg-[#1a1a1a] rounded-xl p-4 mb-4">
      <p className="text-xs text-[#6b7280] uppercase tracking-wider mb-3">{title}</p>
      {children}
    </div>
  )
}

function WeightChart({ points }) {
  const w = 320, h = 100
  const kgs = points.map(p => p.kg)
  const minKg = Math.min(...kgs, 60) - 1
  const maxKg = Math.max(...kgs, 60) + 1
  const range = maxKg - minKg || 1

  function x(i) { return (i / (points.length - 1)) * (w - 20) + 10 }
  function y(kg) { return h - 10 - ((kg - minKg) / range) * (h - 20) }

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(p.kg)}`).join(' ')
  const goalY = y(60)

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{height:100}}>
      {/* Goal line */}
      <line x1={10} y1={goalY} x2={w-10} y2={goalY} stroke="#22c55e33" strokeWidth="1" strokeDasharray="4,4" />
      <text x={w-12} y={goalY-3} fill="#22c55e" fontSize="8" textAnchor="end">60kg</text>
      {/* Weight line */}
      <path d={path} fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Dots */}
      {points.map((p, i) => (
        <circle key={i} cx={x(i)} cy={y(p.kg)} r="3" fill="#22c55e" />
      ))}
    </svg>
  )
}
