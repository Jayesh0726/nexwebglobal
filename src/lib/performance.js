// Opt-in local measurement: open any page with ?measure=1 and read the console.
// Observed timings describe this visit, not field Core Web Vitals.
export function measurePerformance() {
  if (typeof PerformanceObserver === 'undefined') return
  const supported = PerformanceObserver.supportedEntryTypes || []
  const observers = []
  let cls = 0, session = 0, sessionStart = 0, previousShift = 0
  const observe = (type, callback, options = {}) => {
    if (!supported.includes(type)) return
    const observer = new PerformanceObserver(callback)
    observer.observe({ type, buffered: true, ...options })
    observers.push(observer)
  }
  observe('largest-contentful-paint', (list) => {
    const entry = list.getEntries().at(-1)
    console.info(`[Nex preview measurement] LCP: ${Math.round(entry.startTime)} ms`)
  })
  observe('layout-shift', (list) => {
    for (const entry of list.getEntries()) {
      if (entry.hadRecentInput) continue
      if (entry.startTime - previousShift < 1000 && entry.startTime - sessionStart < 5000) session += entry.value
      else { session = entry.value; sessionStart = entry.startTime }
      previousShift = entry.startTime
      cls = Math.max(cls, session)
    }
    console.info(`[Nex preview measurement] CLS: ${cls.toFixed(4)}`)
  })
  observe('event', (list) => {
    const interactions = list.getEntries().filter(entry => entry.interactionId)
    if (interactions.length) console.info(`[Nex preview measurement] Longest interaction in this batch: ${Math.max(...interactions.map(entry => entry.duration))} ms`)
  }, { durationThreshold: 16 })
  window.addEventListener('pagehide', () => observers.forEach(observer => observer.disconnect()), { once: true })
}
