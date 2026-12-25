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
  function show(step = 0) {
    index = (index + step + slides.length) % slides.length
    const { src, caption } = slides[index]
    for (const image of viewer.open ? [thumb, full] : [thumb]) {
      image.alt = project.title + ' — ' + caption
      image.src = src
      if (step && matchMedia('(prefers-reduced-motion:no-preference)').matches) {
        image.animate([{ opacity: .45, translate: step * 10 + 'px 0' }, { opacity: 1, translate: '0 0' }], { duration: 230, easing: 'ease-out' })
      }
    }
    labels.forEach(label => label.textContent = (index + 1) + ' / ' + slides.length + ' · ' + caption)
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
