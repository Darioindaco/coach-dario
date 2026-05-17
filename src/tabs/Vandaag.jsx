import { weekSchedule, sessionLabels, DAY_KEYS } from '../data/workoutData'
import { getMealsForDay } from '../data/mealsData'
import { skillMobility } from '../data/workoutData'

const PHASE_NAMES = { 1:'Foundation', 2:'Foundation', 3:'Foundation', 4:'Push/Pull/Legs', 5:'Push/Pull/Legs', 6:'Push/Pull/Legs', 7:'Peak', 8:'Peak' }
const NL_DAYS = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag']
const NL_MONTHS = ['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec']

export default function Vandaag({ appState, setTab }) {
  const now = new Date()
  const dayIndex = now.getDay() // 0=sun
  const dayKey = DAY_KEYS[dayIndex]
  const week = appState.currentWeek
  const schedule = weekSchedule[week] || weekSchedule[1]
  const sessionType = schedule[dayKey] || 'rest'
  const sessionLabel = sessionLabels[sessionType]
  const meals = getMealsForDay(now.getDate())
  const isRest = sessionType === 'rest'
  const phaseName = PHASE_NAMES[week]

  const dateStr = `${NL_DAYS[dayIndex]} ${now.getDate()} ${NL_MONTHS[now.getMonth()]}`

  return (
    <div className="px-4 pt-6 pb-4">
      {/* Header */}
      <div className="mb-5">
        <p className="text-[#6b7280] text-xs uppercase tracking-widest mb-1">{dateStr}</p>
        <h1 className="text-2xl font-bold leading-tight mb-0.5">Week {week} van 8</h1>
        <p className="text-[#22c55e] text-xs font-semibold uppercase tracking-wider">Fase: {phaseName}</p>
      </div>

      {/* Today's session */}
      <div className={`rounded-xl p-5 mb-4 ${isRest ? 'bg-[#111]' : 'bg-[#0f2d1a] border border-[#22c55e33]'}`}>
        {isRest ? (
          <div>
            <p className="text-[#6b7280] text-xs uppercase tracking-wider mb-1">Vandaag</p>
            <p className="text-lg font-semibold">😴 Rustdag</p>
            <p className="text-sm text-[#6b7280] mt-1">Mobiliteit vanavond aanbevolen</p>
          </div>
        ) : (
          <div>
            <p className="text-[#22c55e] text-xs uppercase tracking-wider mb-1">Training vandaag</p>
            <p className="text-lg font-bold mb-3">{sessionLabel}</p>
            <button
              onClick={() => setTab('training')}
              className="w-full bg-[#22c55e] text-black font-bold py-3 rounded-lg text-sm"
            >
              Start Training →
            </button>
          </div>
        )}
      </div>

      {/* Rest day mobility preview */}
      {isRest && (
        <div className="bg-[#1a1a1a] rounded-xl p-4 mb-4">
          <p className="text-xs text-[#6b7280] uppercase tracking-wider mb-3">Avond Mobility</p>
          {skillMobility.mobility.slice(0, 4).map((m, i) => (
            <div key={i} className="flex justify-between items-center py-1.5 border-b border-[#222] last:border-0">
              <span className="text-sm">{m.name}</span>
              <span className="text-xs text-[#6b7280]">{m.duration}</span>
            </div>
          ))}
        </div>
      )}

      {/* Meals */}
      <div className="bg-[#1a1a1a] rounded-xl p-4 mb-4">
        <p className="text-xs text-[#6b7280] uppercase tracking-wider mb-3">Voeding vandaag</p>

        <MealRow icon="🥗" label="Lunch" value={meals.lunch} sub={null} />
        <MealRow icon="⚡" label="Pre-workout snack" value={meals.preworkout.name} sub={`${meals.preworkout.kcal} kcal · ${meals.preworkout.protein}g eiwit`} />
        <MealRow icon="🍽️" label="Avondeten" value={meals.dinner.name} sub={`${meals.dinner.kcal} kcal · ${meals.dinner.protein}g eiwit`} />

        {meals.dinner.recipe && (
          <div className="mt-3 p-3 bg-[#111] rounded-lg">
            <p className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">Recept</p>
            <p className="text-xs text-[#9ca3af]">{meals.dinner.recipe}</p>
          </div>
        )}
      </div>

      {/* Macro totaal */}
      <div className="bg-[#1a1a1a] rounded-xl p-4">
        <p className="text-xs text-[#6b7280] uppercase tracking-wider mb-3">Macro's vandaag</p>
        <div className="flex gap-4">
          <MacroCard label="Calorieën" value={meals.totalKcal} unit="kcal" target={1650} />
          <MacroCard label="Eiwit" value={meals.totalProtein} unit="g" target={130} />
        </div>
      </div>
    </div>
  )
}

function MealRow({ icon, label, value, sub }) {
  return (
    <div className="py-2.5 border-b border-[#222] last:border-0">
      <div className="flex items-start gap-2">
        <span className="text-base leading-none mt-0.5">{icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] text-[#6b7280] uppercase tracking-wider">{label}</p>
          <p className="text-sm font-medium truncate">{value}</p>
          {sub && <p className="text-xs text-[#6b7280]">{sub}</p>}
        </div>
      </div>
    </div>
  )
}

function MacroCard({ label, value, unit, target }) {
  const pct = Math.min(100, Math.round(value / target * 100))
  const over = value > target
  return (
    <div className="flex-1 bg-[#111] rounded-lg p-3">
      <p className="text-[10px] text-[#6b7280] uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-xl font-bold ${over ? 'text-red-400' : 'text-white'}`}>{value}<span className="text-xs font-normal text-[#6b7280] ml-1">{unit}</span></p>
      <div className="h-1.5 bg-[#262626] rounded-full mt-2">
        <div className={`h-full rounded-full transition-all ${over ? 'bg-red-400' : 'bg-[#22c55e]'}`} style={{width:`${pct}%`}} />
      </div>
      <p className="text-[10px] text-[#6b7280] mt-1">doel: {target}{unit}</p>
    </div>
  )
}
