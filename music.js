// Spotify handles playback. No Spotify requests until the visitor opens the panel.
; (() => {
  const toggle = document.getElementById('musicToggle')
  const panel = document.getElementById('musicPanel')
  const close = document.getElementById('musicClose')
  const slot = document.getElementById('musicFrame')
  const status = document.getElementById('musicStatus')
  const next = document.getElementById('musicNext')
  const link = document.getElementById('musicTrack')
  const ids = [...new Set(spotifyTracks.map(url =>
    /^https:\/\/open\.spotify\.com\/track\/([a-zA-Z0-9]{22})(?:[/?#]|$)/.exec(url)?.[1]
  ).filter(Boolean))]
  let current, timer, closing, controller, apiPromise, generation = 0

  function spotifyAPI() {
    if (!apiPromise) apiPromise = new Promise((resolve, reject) => {
      window.onSpotifyIframeApiReady = resolve
      const script = document.createElement('script')
      script.src = 'https://open.spotify.com/embed/iframe-api/v1'
      script.onerror = reject
      document.head.append(script)
    })
    return apiPromise
  }

  function clearPlayer() {
    generation++
    clearTimeout(timer)
    controller?.destroy()
    controller = null
    slot.replaceChildren()
  }

  function choose(play = false) {
    clearPlayer()
    const request = generation
    const options = ids.filter(id => id !== current)
    current = options[Math.floor(Math.random() * options.length)] || ids[0]
    next.hidden = ids.length < 2
    link.hidden = !current
    if (!current) {
      status.textContent = 'No tracks configured. Try the full playlist.'
      return
    }
    link.href = 'https://open.spotify.com/track/' + current
    if (!navigator.onLine) {
      status.textContent = 'You’re offline. Reconnect and try again.'
      return
    }
    status.textContent = 'Loading Spotify…'
    const mount = document.createElement('div')
    slot.append(mount)
    timer = setTimeout(() => fallback(), 10000)
    function fallback() {
      if (request !== generation) return
      clearPlayer()
      manualPlayer()
    }
    spotifyAPI().then(api => {
      if (request !== generation) return
      api.createController(mount, { uri: 'spotify:track:' + current, width: '100%', height: 152 }, player => {
        if (request !== generation) { player.destroy(); return }
        controller = player
        player.addListener('ready', () => {
          if (request !== generation) return
          clearTimeout(timer)
          status.textContent = 'Press play in Spotify. Availability may vary.'
          if (play) {
            play = false
            status.textContent = 'Starting song…'
            timer = setTimeout(() => status.textContent = 'If playback hasn’t started, press play in Spotify.', 5000)
            player.play()
          }
        })
        player.addListener('playback_update', event => {
          if (request !== generation || event.data.isPaused || event.data.isBuffering) return
          clearTimeout(timer)
          status.textContent = 'Use Spotify’s controls to pause or resume.'
        })
      })
    }).catch(fallback)
  }

  function manualPlayer() {
    const frame = document.createElement('iframe')
    frame.title = 'Spotify track player'
    frame.allow = 'encrypted-media; fullscreen; picture-in-picture'
    frame.src = 'https://open.spotify.com/embed/track/' + current
    const fallback = () => {
      if (slot.contains(frame)) status.textContent = 'Player unavailable? Try another song or open the track on Spotify.'
    }
    frame.onload = () => {
      if (!slot.contains(frame)) return
      clearTimeout(timer)
      status.textContent = 'Press play in Spotify. Availability may vary.'
    }
    frame.onerror = fallback
    timer = setTimeout(fallback, 10000)
    slot.append(frame)
  }

  function setOpen(open) {
    clearTimeout(closing)
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close music corner and stop playback' : 'Open music corner')
    panel.inert = !open
    if (open) {
      panel.hidden = false
      choose()
      close.focus({ preventScroll: true })
    } else {
      clearPlayer()
      toggle.focus({ preventScroll: true })
      closing = setTimeout(() => panel.hidden = true, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 180)
    }
  }
  toggle.onclick = () => setOpen(toggle.getAttribute('aria-expanded') !== 'true')
  next.onclick = () => choose(true)
  close.onclick = () => setOpen(false)
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true' && !document.querySelector('dialog[open]')) setOpen(false)
  })
  window.addEventListener('online', () => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !slot.firstChild) choose()
  })
  // Keep the floating control clear of the centered hero links on phones.
  const dock = document.getElementById('music')
  const actions = document.querySelector('.hero .actions')
  const mobile = matchMedia('(max-width:720px)')
  function positionDock() {
    if (!mobile.matches) return
    const box = actions.getBoundingClientRect()
    const overlap = box.bottom > innerHeight - 100 && box.top < innerHeight - 8
    dock.style.setProperty('--lift', overlap ? (innerHeight - box.top + 16) + 'px' : '0px')
  }
  actions.addEventListener('animationend', positionDock)
  document.fonts.ready.then(positionDock)
  new ResizeObserver(positionDock).observe(actions)
  window.addEventListener('scroll', positionDock, { passive: true })
  window.addEventListener('resize', positionDock)
  positionDock()
})()


