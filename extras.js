;(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  $('#kickOff').onclick=()=>{
    if($('#ball')) return $('#ball').focus()
    const board=append(document.body,'div','')
    board.id='scoreBoard'
    const score=append(board,'span','Keep-ups · 0')
    score.setAttribute('aria-live','polite')
    const exit=append(board,'button','Exit ×')
    const ball=append(document.body,'button','')
    const icon=append(ball,'span','⚽')
    ball.id='ball'
    ball.setAttribute('aria-label','Kick ball')
    ball.focus({preventScroll:true})
    const size=ball.offsetWidth
    let x=innerWidth/2-size/2,y=0,vx=85,vy=0,count=0,best=0,frame,time
    let ceiling,floor
    const gravity=1350
    function draw(){
      ball.style.transform='translate('+x+'px,'+y+'px)'
      icon.style.transform='rotate('+(reduced.matches?0:x*1.6)+'deg)'
    }
    function tick(now){
      const dt=Math.min(.035,(now-(time||now))/1000)
      time=now
      x+=vx*dt
      vy+=gravity*dt
      y+=vy*dt
      if(x<0||x>innerWidth-size){x=Math.max(0,Math.min(x,innerWidth-size));vx*=-1}
      if(y<ceiling){y=ceiling;vy=Math.abs(vy)*.65}
      if(y>=floor){
        y=floor
        vy*=-.56
        vx*=.77
        count=0
        score.textContent='Keep-ups · 0 / Best '+best
        if(Math.abs(vy)<38){draw();frame=null;return}
      }
      draw()
      frame=requestAnimationFrame(tick)
    }
    function start(){
      cancelAnimationFrame(frame)
      frame=null
      time=0
      floor=Math.max(0,innerHeight-size-4)
      ceiling=Math.min(board.getBoundingClientRect().bottom+4,floor*.75)
      x=Math.max(0,Math.min(x,innerWidth-size))
      y=reduced.matches?(ceiling+floor)/2:Math.max(ceiling,Math.min(y,floor))
      draw()
      if(!reduced.matches) frame=requestAnimationFrame(tick)
    }
    function kick(e){
      best=Math.max(best,++count)
      score.textContent='Keep-ups · '+count+' / Best '+best
      vx=e.type==='pointerdown'?Math.max(-310,Math.min(310,(x+size/2-e.clientX)*11)):120
      vy=-Math.min(980,Math.sqrt(innerHeight*1900))
      if(!frame&&!reduced.matches) start()
    }
    // Register the kick on contact, even when the ball moves before release.
    ball.onpointerdown=e=>{if(e.isPrimary && e.button===0) kick(e)}
    ball.onclick=e=>{if(e.detail===0) kick(e)}
    function dismiss(e){
      if(e.type==='keydown' && e.key!=='Escape') return
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown',dismiss)
      reduced.removeEventListener('change',start)
      window.removeEventListener('resize',start)
      ball.remove()
      board.remove()
      $('#kickOff').focus({preventScroll:true})
    }
    exit.onclick=dismiss
    document.addEventListener('keydown',dismiss)
    window.addEventListener('resize',start)
    reduced.addEventListener('change',start)
    start()
  }
})()

;(() => {
  function greet() {
    const hour = new Date().getHours()
    const period = hour < 5 ? 'HELLO, NIGHT OWL' : hour < 12 ? 'GOOD MORNING' : hour < 18 ? 'GOOD AFTERNOON' : 'GOOD EVENING'
    $('#greeting').textContent = period + ', I’M'
  }
  greet()
  window.addEventListener('pageshow', greet)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) greet() })

  const status = $('#availability')
  const labels = {
    ask: 'Ask about availability',
    internships: 'Open to internships',
    freelance: 'Available for freelance work',
    both: 'Open to internships and freelance work',
    closed: 'Currently unavailable'
  }
  if (Object.hasOwn(labels, portfolio.availability)) {
    status.textContent = labels[portfolio.availability]
    status.dataset.state = portfolio.availability
    status.hidden = false
  }

  const strip = $('.strip div')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let previous = scrollY, time = performance.now(), frame = 0, speed = 0
  function settle() {
    speed *= .87
    if (reduced.matches || Math.abs(speed) < .01) {
      strip.style.removeProperty('transform')
      frame = 0
      return
    }
    const shift = innerWidth <= 720 ? 1 : 3
    strip.style.transform = 'translateX(' + (-speed * shift) + '%) skewX(' + (-speed * 7) + 'deg)'
    frame = requestAnimationFrame(settle)
  }
  window.addEventListener('scroll', () => {
    const now = performance.now()
    const velocity = (scrollY - previous) / Math.max(12, now - time)
    previous = scrollY
    time = now
    if (reduced.matches) return
    const rect = strip.getBoundingClientRect()
    if (rect.bottom < 0 || rect.top > innerHeight) return
    speed = Math.max(-1, Math.min(1, velocity / 2.5))
    if (!frame) frame = requestAnimationFrame(settle)
  }, { passive: true })
})()
