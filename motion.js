// Shares the DOM helpers and navigation created by main.js.
(() => {
  const motion = matchMedia('(prefers-reduced-motion:no-preference)')
  const desktop = matchMedia('(pointer:fine) and (min-width:801px)')
  const lite = navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2
  root.classList.toggle('lite', !!lite)
  const hero = $('.hero'), art = $('.art'), cursor = $('#cursor'), progress = $('#progress')
  const links = [...nav.querySelectorAll('a[href^="#"]')], sections = links.map(a => $(a.hash))
  const contact = $('#contact')
  const decorate = (parent, name) => {
    const el = append(parent, 'span', '')
    el.className = name
    el.setAttribute('aria-hidden', 'true')
    return el
  }
  const effects = decorate(art, 'effects')
  const cube = decorate(effects, 'cube')
  for (const angle of [0, 90, 180, 270, 90, -90]) {
    append(cube, 'span', '').style.setProperty('--face', angle + 'deg')
  }
  decorate(effects, 'orbit')
  const halo = decorate(hero, 'halo'), spot = decorate(hero, 'spot')
  const trail = Array.from({ length: 8 }, () => decorate(document.body, 'trail'))
  const sparks = [[3, 16], [7, 78], [91, 26], [94, 71], [82, 96], [52, 4]]
  sparks.forEach(([x, y], i) => {
    const el = decorate(effects, 'spark')
    el.style.cssText = 'left:' + x + '%;top:' + y + '%;--delay:' + i * 120 + 'ms'
  })
  const ready = () => root.classList.add('ready')
  if (document.readyState === 'complete') ready()
  else addEventListener('load', ready, { once: true })

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      target.classList.add(target.matches('.block') ? 'reveal' : 'arrived')
      observer.unobserve(target)
    }
  })
  all('#tools > div').forEach(group => {
    group.querySelectorAll('span').forEach((tag, i) => tag.style.setProperty('--delay', i * 38 + 'ms'))
    observer.observe(group)
  })
  all('.block').forEach(el => observer.observe(el))

  let rich = false, frame = 0, active
  function update() {
    frame = 0
    const range = root.scrollHeight - innerHeight
    const amount = Math.min(1, Math.max(0, scrollY / Math.max(1, range)))
    let index = -1
    if (contact.getBoundingClientRect().top > 120) {
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top <= 120) index = i
      })
    }
    const link = links[index]
    const left = link?.offsetLeft || 0, width = link?.offsetWidth || 0
    if (active !== link) {
      nav.querySelector('[aria-current]')?.removeAttribute('aria-current')
      link?.setAttribute('aria-current', 'location')
      active = link
    }
    nav.style.setProperty('--left', left + 'px')
    nav.style.setProperty('--width', width + 'px')
    nav.classList.add('tracked')
    progress.style.transform = 'scaleX(' + amount + ')'
    if (rich) art.style.translate = '0 ' + Math.min(48, scrollY * .085) + 'px'
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
  }
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  new ResizeObserver(schedule).observe(document.body)
  document.fonts.ready.then(schedule)

  let last = 0, particle = 0
  function pointer(e) {
    if (!rich || e.pointerType === 'touch') return
    const x = e.clientX, y = e.clientY
    cursor.style.opacity = 1
    cursor.style.transform = 'translate(' + x + 'px,' + y + 'px)'
    if (e.timeStamp - last < 42 || !(e.movementX || e.movementY)) return
    last = e.timeStamp
    const dot = trail[particle++ % trail.length]
    dot.style.translate = x + 'px ' + y + 'px'
    dot.animate([{ opacity: .65, transform: 'scale(1)' }, { opacity: 0, transform: 'translateY(12px) rotate(90deg) scale(0)' }], { duration: 310, easing: 'ease-out' })
  }
  document.addEventListener('pointermove', pointer)
  const hide = () => cursor.style.opacity = 0
  root.addEventListener('pointerleave', hide)
  addEventListener('blur', hide)
  const targets = [hero, ...all('.btn,#work summary,.shots')]
  function reset(el) {
    for (const name of ['--rx', '--ry', '--mx', '--my']) el.style.removeProperty(name)
    if (el === hero) spot.style.opacity = 0
  }
  for (const el of targets) {
    el.addEventListener('pointermove', e => {
      if (!rich || e.pointerType === 'touch') return
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left, y = e.clientY - rect.top
      if (el.matches('.btn')) {
        el.style.setProperty('--mx', (x - rect.width / 2) * .08 + 'px')
        el.style.setProperty('--my', (y - rect.height / 2) * .13 + 'px')
        return
      }
      if (el === hero) {
        spot.style.opacity = 1
        spot.style.transform = 'translate(' + x + 'px,' + y + 'px)'
      }
      el.style.setProperty('--rx', (.5 - y / rect.height) * 12 + 'deg')
      el.style.setProperty('--ry', (x / rect.width - .5) * 16 + 'deg')
    })
    el.addEventListener('pointerleave', () => reset(el))
  }
  function configure() {
    rich = motion.matches && desktop.matches && !lite
    for (const el of [effects, halo, spot, cursor, ...trail]) el.hidden = !rich
    hide()
    targets.forEach(reset)
    art.style.translate = ''
    schedule()
  }
  motion.addEventListener('change', configure)
  desktop.addEventListener('change', configure)
  configure()
  let taps = 0
  $('.logo').onclick = () => {
    if (++taps % 3 || !motion.matches) return
    $('.art img').animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(360deg)' }], { duration: 850, easing: 'ease-in-out' })
    if (rich) for (const [i, dot] of trail.entries()) {
      const angle = i * Math.PI / 4
      dot.style.translate = '50vw 45vh'
      dot.animate([{ opacity: 1, transform: 'scale(2)' }, { opacity: 0, transform: 'translate(' + Math.cos(angle) * 230 + 'px,' + Math.sin(angle) * 230 + 'px) rotate(180deg)' }], { duration: 760, easing: 'ease-out' })
    }
  }
})()
