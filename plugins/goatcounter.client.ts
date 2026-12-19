/**
 * Real visit analytics with GoatCounter: no cookies, so no consent banner.
 * The script loads after an idle moment and every SPA navigation is counted once.
 */
type GoatCounter = { count: (vars: { path: string }) => void }

declare global {
  interface Window {
    goatcounter?: GoatCounter & { no_onload?: boolean }
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  const code = useRuntimeConfig().public.goatcounterCode
  if (!code) {
    return
  }

  const pending: string[] = []
  const count = (path: string) => {
    if (window.goatcounter?.count) {
      window.goatcounter.count({ path })
      return
    }
    pending.push(path)
  }

  window.goatcounter = { ...window.goatcounter, no_onload: true } as Window['goatcounter']

  const load = () => {
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://gc.zgo.at/count.js'
    script.dataset.goatcounter = `https://${code}.goatcounter.com/count`
    script.addEventListener('load', () => pending.splice(0).forEach(count))
    document.head.appendChild(script)
  }

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(load, { timeout: 4000 })
  }
  else {
    setTimeout(load, 2000)
  }

  let lastPath = window.location.pathname
  count(lastPath)
  nuxtApp.hook('page:finish', () => {
    const path = window.location.pathname
    if (path !== lastPath) {
      lastPath = path
      count(path)
    }
  })
})
