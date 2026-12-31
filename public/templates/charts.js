(() => {
  const language = document.querySelector('#language')
  const sync = () => { language.hash = location.hash }
  sync()
  addEventListener('hashchange',sync)
  const preview = document.querySelector('#preview')
  const main = document.querySelector('main')
  preview.hidden = false
  preview.onclick = () => {
    const narrow = main.classList.toggle('narrow')
    preview.setAttribute('aria-pressed', String(narrow))
    preview.textContent = narrow ? preview.dataset.original : preview.dataset.narrow
  }
  for (const button of document.querySelectorAll('[data-save]')) {
    button.hidden = false
    button.onclick = () => {
      const drawing = document.getElementById(button.dataset.save).querySelector('svg').cloneNode(true)
      const theme = getComputedStyle(document.documentElement)
      // Resolve the page palette so SVG editors need no CSS variables.
      drawing.setAttribute('viewBox','0 -35 480 315')
      const ns = drawing.namespaceURI
      const background = document.createElementNS(ns,'rect')
      for (const [key,value] of Object.entries({x:'0',y:'-35',width:'480',height:'315',fill:'var(--paper)'})) {
        background.setAttribute(key,value)
      }
      drawing.prepend(background)
      const label = document.createElementNS(ns,'text')
      label.setAttribute('x','12')
      label.setAttribute('y','-11')
      label.setAttribute('font-size','14')
      label.textContent = drawing.getAttribute('aria-label')
      drawing.append(label)
      const xml = new XMLSerializer().serializeToString(drawing).replace(
        /var\((--[a-z-]+)\)/g, (_, token) => theme.getPropertyValue(token).trim()
      )
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([xml],{type:'image/svg+xml'}))
      link.download = button.dataset.save+'.svg'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href),1000)
    }
  }
})()
