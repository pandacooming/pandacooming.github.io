(() => {
  const key = 'max-yang-theme'
  const light = window.matchMedia('(prefers-color-scheme: light)')
  let saved
  try { saved = localStorage.getItem(key) } catch {}
  let theme = ['light', 'dark'].includes(saved) ? saved : null
  const update = () => {
    const mode = theme || (light.matches ? 'light' : 'dark')
    document.documentElement.dataset.theme = mode
    const toggle = document.getElementById('theme')
    if (toggle) {
      const label = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      toggle.setAttribute('aria-label', label)
      toggle.title = label
      toggle.hidden = false
    }
  }
  update()
  window.addEventListener('DOMContentLoaded', () => {
    update()
    document.getElementById('theme').addEventListener('click', () => {
      theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
      update()
      try { localStorage.setItem(key, theme) } catch {}
    })
    light.addEventListener?.('change', update)
  })
})()
