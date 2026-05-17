import { useState } from 'react'
import { useAppState } from './hooks/useAppState'
import Vandaag from './tabs/Vandaag'
import Training from './tabs/Training'
import Progressie from './tabs/Progressie'
import Coach from './tabs/Coach'
import Onboarding from './components/Onboarding'

const TABS = [
  { id:'vandaag',   label:'Vandaag',   icon:'📅' },
  { id:'training',  label:'Training',  icon:'💪' },
  { id:'progressie',label:'Progressie',icon:'📈' },
  { id:'coach',     label:'Coach',     icon:'🤖' },
]

export default function App() {
  const [tab, setTab] = useState('vandaag')
  const appState = useAppState()

  if (!appState.isInitialized) {
    return <Onboarding onDone={appState.init} />
  }

  return (
    <div className="flex flex-col h-full max-w-[430px] mx-auto relative">
      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-[60px]">
        {tab === 'vandaag'    && <Vandaag    appState={appState} setTab={setTab} />}
        {tab === 'training'   && <Training   appState={appState} />}
        {tab === 'progressie' && <Progressie appState={appState} />}
        {tab === 'coach'      && <Coach      appState={appState} />}
      </div>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[#111] border-t border-[#222] flex z-50" style={{height:60}}>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 text-xs transition-colors ${
              tab === t.id ? 'text-[#22c55e]' : 'text-[#666]'
            }`}
            style={{minHeight:44}}
          >
            <span className="text-lg leading-none">{t.icon}</span>
            <span className="text-[10px] uppercase tracking-wider">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
