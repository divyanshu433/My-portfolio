function createGallery(container, project) {
  const slides = project.gallery
  let index = 0
  container.className = 'shots'
  const viewer = append(document.body, 'dialog', '')
  viewer.className = 'viewer'
  viewer.setAttribute('aria-label', project.title + ' screenshots')
  const bar = append(viewer, 'div', '')
  bar.className = 'viewerBar'
  append(bar, 'b', project.title)
  append(bar, 'button', 'Close ×').onclick = () => viewer.close()
  const cover = append(container, 'button', '')
  cover.className = 'preview cover'
  cover.setAttribute('aria-haspopup', 'dialog')
  cover.setAttribute('aria-label', 'Enlarge ' + project.title + ' screenshots')
  const thumb = append(cover, 'img', '')
  thumb.loading = 'lazy'
  const full = append(viewer, 'img', '')
  full.draggable = false
  const labels = []
  const wrap = n => (n + slides.length) % slides.length
  const neighbors = new Map()
  const saveData = navigator.connection?.saveData
  let revision = 0

  // Keep just the adjacent screenshots ready, including wraparound.
  function warmNeighbors() {
    if (saveData || slides.length < 2) return
    const nearby = new Set([wrap(index - 1), wrap(index + 1)])
    for (const n of neighbors.keys()) if (!nearby.has(n)) neighbors.delete(n)
    for (const n of nearby) {
      if (neighbors.has(n)) continue
      const image = new Image()
      image.fetchPriority = 'low'
      image.src = slides[n].src
      neighbors.set(n, image)
      image.decode().catch(() => {
        if (neighbors.get(n) === image) neighbors.delete(n)
      })
    }
  }

  if (!saveData && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) warmNeighbors()
      else neighbors.clear()
    }, { rootMargin: '450px 0px' })
    observer.observe(cover)
  }

  function show(step = 0) {
    const request = ++revision
    index = wrap(index + step)
    const { src, caption } = slides[index]
    const position = (index + 1) + ' / ' + slides.length + ' · '
    const setLabel = text => labels.forEach(label => label.textContent = position + text)
    const active = viewer.open ? full : thumb
    for (const image of viewer.open ? [thumb, full] : [thumb]) {
      image.alt = project.title + ' — ' + caption
      if (image.getAttribute('src') !== src || !image.naturalWidth) image.src = src
    }
    if (!step && !viewer.open) {
      setLabel(caption)
      return
    }
    warmNeighbors()
    const timer = setTimeout(() => {
      if (revision === request) setLabel('Loading…')
    }, 100)
    active.decode().then(() => {
      if (revision !== request) return
      setLabel(caption)
      if (step && matchMedia('(prefers-reduced-motion:no-preference)').matches) {
        active.animate([{ opacity: .75, translate: step * 6 + 'px 0' }, { opacity: 1, translate: '0 0' }], { duration: 140, easing: 'ease-out' })
      }
    }, () => {
      if (revision === request) setLabel('Image unavailable')
    }).finally(() => clearTimeout(timer))
  }
  for (const area of [container, viewer]) {
    const controls = append(area, 'div', '')
    controls.className = 'slideControls'
    const prev = append(controls, 'button', '←')
    const label = append(controls, 'span', '')
    labels.push(label)
    label.setAttribute('aria-live', 'polite')
    const next = append(controls, 'button', '→')
    prev.setAttribute('aria-label', 'Previous screenshot')
    next.setAttribute('aria-label', 'Next screenshot')
    prev.onclick = () => show(-1)
    next.onclick = () => show(1)
    area.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        show(event.key === 'ArrowLeft' ? -1 : 1)
      }
    })
  }
  let swiped = false
  for (const surface of [cover, full]) {
    let start
    surface.ontouchstart = e => {
      swiped = false
      start = e.touches.length === 1 ? e.touches[0] : null
    }
    surface.ontouchend = e => {
      if (!start || (surface === cover && container.parentElement.classList.contains('scrollable'))) return
      const dx = e.changedTouches[0].clientX - start.clientX
      const dy = e.changedTouches[0].clientY - start.clientY
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) {
        swiped = true
        show(dx < 0 ? 1 : -1)
      }
      start = null
    }
  }
  cover.onclick = e => {
    if (swiped && e.detail) { swiped = false; return }
    viewer.showModal()
    show()
  }
  show()
}
