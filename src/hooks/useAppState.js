import { useState, useEffect } from 'react'

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback }
  catch { return fallback }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)) } catch {}
}

export function useLocalState(key, fallback) {
  const [state, setState] = useState(() => load(key, fallback))
  const set = (val) => {
    setState(prev => {
      const next = typeof val === 'function' ? val(prev) : val
      save(key, next)
      return next
    })
  }
  return [state, set]
}

export function useAppState() {
  const [startWeek, setStartWeek] = useLocalState('startWeek', null)         // 1-8
  const [startDate, setStartDate] = useLocalState('startDate', null)         // ISO string
  const [bwPrefs, setBwPrefs]     = useLocalState('bwPrefs', {})             // {exerciseId: 'bw'|'db'}
  const [log, setLog]             = useLocalState('workoutLog', [])          // [{date, session}]
  const [weight, setWeight]       = useLocalState('weightLog', [])           // [{date, kg}]
  const [prs, setPrs]             = useLocalState('prs', {})                 // {pullups:{val,date}, pushups:{val,date}}
  const [skills, setSkills]       = useLocalState('skills', {})              // {muscle_up:2, handstand:1, ...}
  const [chatHistory, setChatHistory] = useLocalState('chatHistory', [])
  const [apiKey, setApiKey]       = useLocalState('apiKey', '')

  // Derive current week from startDate
  function getCurrentWeek() {
    if (!startDate) return startWeek || 1
    const start = new Date(startDate)
    const now = new Date()
    const diffDays = Math.floor((now - start) / (1000 * 60 * 60 * 24))
    const w = Math.floor(diffDays / 7) + (startWeek || 1)
    return Math.min(8, Math.max(1, w))
  }

  function logWorkout(session) {
    const today = new Date().toISOString().split('T')[0]
    setLog(prev => {
      const filtered = prev.filter(e => e.date !== today)
      return [...filtered, { date: today, session }]
    })
  }

  function init(week) {
    setStartWeek(week)
    setStartDate(new Date().toISOString())
  }

  return {
    startWeek, startDate, init,
    bwPrefs, setBwPrefs,
    log, logWorkout,
    weight, setWeight,
    prs, setPrs,
    skills, setSkills,
    chatHistory, setChatHistory,
    apiKey, setApiKey,
    currentWeek: getCurrentWeek(),
    isInitialized: startWeek !== null,
  }
}
