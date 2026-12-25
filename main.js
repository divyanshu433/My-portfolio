const $ = s => document.querySelector(s)
const all = s => document.querySelectorAll(s)
const root = document.documentElement
const menu = $('#menu'), nav = $('nav')
function toggle(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? '×' : '☰'
}
menu.onclick = () => {
  toggle(!nav.classList.contains('open'))
  if (nav.classList.contains('open')) nav.firstElementChild.focus()
}
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && e.target !== menu) toggle(false)
})
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggle(false) })
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})

function append(parent, tag, label) {
  const el = document.createElement(tag)
  el.textContent = label
  parent.append(el)
  return el
}
const profile = portfolio.leetcode
$('#solved').textContent = profile.solved
$('#language').textContent = profile.language
if (profile.url) {
  append($('.analysis'), 'a', 'View LeetCode profile ↗').href = profile.url
}
for (const [category, skills] of Object.entries(portfolio.skills)) {
  const group = append($('#tools'), 'div', '')
  append(group, 'h3', category)
  for (const skill of skills) {
    const tag = append(group, 'span', '')
    if (!skillNotes[skill]) {
      tag.textContent = skill
      continue
    }
    const button = append(tag, 'button', skill)
    button.setAttribute('aria-pressed', 'false')
    button.setAttribute('aria-controls', 'skillNote')
    button.onclick = () => {
      const selected = button.getAttribute('aria-pressed') === 'true'
      $('#tools [aria-pressed=true]')?.setAttribute('aria-pressed', 'false')
      button.setAttribute('aria-pressed', String(!selected))
      $('#skillNote').textContent = selected ? 'Select a skill to see how it fits into a project.' : skill + ' — ' + skillNotes[skill]
    }
  }
}
for (const [index, p] of portfolio.projects.entries()) {
  const container = append($('#work'), 'div', '')
  if (p.gallery?.length) createGallery(container, p)
  const card = append(container, 'details', '')
  const title = append(card, 'summary', '')
  const preview = append(title, p.image ? 'img' : 'span', '')
  preview.className = 'preview'
  if (p.image) {
    preview.loading = 'lazy'
    preview.alt = p.alt
    preview.src = p.image
  } else if (!p.gallery?.length) {
    append(preview, 'b', String(index + 1).padStart(2, '0'))
    append(preview, 'small', 'PREVIEW PENDING')
  } else preview.remove()
  title.append(p.title)
  if (p.demo) append(title, 'span', '● Live').className = 'liveBadge'
  else append(card, 'p', 'Completed · Not deployed')
  if (p.description) append(card, 'p', p.description)
  if (p.stack.length) append(card, 'p', p.stack.join(' / '))
  const links = append(container, 'div', '')
  links.className = 'projectLinks'
  for (const [label, url, classes] of [
    ['Live Demo ↗', p.demo, 'btn primary'],
    ['GitHub ↗', p.repo, 'btn repo']
  ]) {
    if (!url) continue
    const link = append(links, 'a', label)
    link.href = url
    link.className = classes
    link.setAttribute('aria-label', label.slice(0, -2) + ' for ' + p.title)
  }
}
function setupProjectPager() {
  const track = $('#work')
  const pager = $('#projectPager')
  const prev = $('#prevProject')
  const next = $('#nextProject')
  const range = $('#projectRange')
  const cards = [...track.children]
  const total = cards.length
  if (!total) return

  const indexDialog = $('#projectIndex')
  const meter = $('#projectMeter')
  let visible, step, last, selected = 0
  const entries = portfolio.projects.map((project, i) => {
    const entry = append($('#indexList'), 'button', '')
    append(entry, 'span', String(i + 1).padStart(2, '0')).className = 'indexNumber'
    const thumb = append(entry, 'img', '')
    thumb.alt = ''
    thumb.loading = 'lazy'
    thumb.src = project.gallery?.[0]?.src || project.image || 'assets/dg.svg'
    const copy = append(entry, 'span', '')
    append(copy, 'b', project.title)
    append(copy, 'span', project.stack.join(' · ')).className = 'indexStack'
    append(entry, 'span', '↗').setAttribute('aria-hidden', 'true')
    entry.onclick = () => {
      indexDialog.close()
      selected = i
      const card = cards[i]
      card.querySelector('details').open = true
      card.querySelector('summary').focus({ preventScroll: true })
      track.scrollTo({ left: Math.min(i, last) * step })
      if (pager.getBoundingClientRect().top < 90) pager.scrollIntoView({ block: 'start' })
      card.animate?.(matchMedia('(prefers-reduced-motion:reduce)').matches ? [] : [
        { outlineColor: 'transparent' }, { outlineColor: 'var(--accent)', offset: .5 },
        { outlineColor: 'transparent' }
      ], 1150)
    }
    return entry
  })
  $('#browseProjects').onclick = () => {
    const start = position()
    if (selected < start || selected >= start + visible) selected = start
    entries.forEach((entry, i) => entry.classList.toggle('chosen', i === selected))
    indexDialog.showModal()
    entries[selected].focus()
  }
  indexDialog.querySelector('button').onclick = () => indexDialog.close()
  indexDialog.addEventListener('click', event => {
    if (event.target !== indexDialog) return
    const rect = indexDialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) indexDialog.close()
  })
  indexDialog.addEventListener('keydown', event => {
    const i = entries.indexOf(document.activeElement)
    const target = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: total - 1 }[event.key]
    if (target === undefined) return
    event.preventDefault()
    entries[Math.min(total - 1, Math.max(0, target))].focus()
  })
  function position() {
    return Math.max(0, Math.min(last, Math.round(track.scrollLeft / step)))
  }
  function update() {
    const start = position()

    prev.disabled = start === 0
    next.disabled = start === last
    const label = visible === 1 ? String(start + 1) : (start + 1) + '–' + (start + visible)
    const text = label + ' / ' + total
    if (range.textContent !== text) range.textContent = text
    meter.style.setProperty('--portion', visible / total * 100 + '%')
    meter.style.setProperty('--offset', start / visible * 100 + '%')
  }
  function measure() {
    const css = getComputedStyle(track)
    visible = Math.min(total, Number(css.getPropertyValue('--visible')))
    last = total - visible
    step = cards[0].getBoundingClientRect().width + parseFloat(css.columnGap)
    pager.hidden = !last
    track.classList.toggle('scrollable', last > 0)
    track.tabIndex = last ? 0 : -1
    update()
  }
  function move(direction) {
    track.scrollTo({ left: (position() + direction) * step })
  }
  prev.onclick = () => move(-1)
  next.onclick = () => move(1)
  track.addEventListener('scroll', update, { passive: true })
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  })
  measure()
  new ResizeObserver(measure).observe(track)
}
setupProjectPager()

const projects = [...all('#work details')]
const expand = $('#expandProjects')
expand.hidden = projects.length < 2
function updateExpand() {
  expand.textContent = projects.every(card => card.open) ? 'Collapse all −' : 'Expand all +'
}
expand.onclick = () => {
  const open = projects.some(card => !card.open)
  projects.forEach(card => card.open = open)
  updateExpand()
}
projects.forEach(card => card.addEventListener('toggle', updateExpand))
for (const [label, value] of Object.entries(portfolio.background)) {
  if (!value) continue
  append($('#history'), 'h3', label)
  append($('#history'), 'p', value)
}
if (portfolio.cv) {
  const preview = append(nav, 'a', 'Resume ↗')
  preview.href = portfolio.cv
  preview.target = '_blank'
  preview.rel = 'noopener noreferrer'
  preview.setAttribute('aria-label', 'Resume (PDF, opens in a new tab)')

  const download = append($('.actions .row'), 'a', 'Download CV ↓')
  download.href = portfolio.cv
  download.download = ''
  download.className = 'btn'
}
$('#year').textContent = new Date().getFullYear()
for (const group of all('.social')) {
  group.innerHTML = `<a href="https://github.com/Divyanshu433"><img class="logoBlack" src="assets/github-black.webp" alt="" width="21" height="21"><img class="logoWhite" src="assets/github-white.webp" alt="" width="21" height="21">GitHub ↗</a>
  <a href="https://linkedin.com/in/divyanshuuu"><img class="logoBlack" src="assets/linkedin-black.jpg" alt="" width="20" height="20"><img class="logoWhite" src="assets/linkedin-white.webp" alt="" width="20" height="20">LinkedIn ↗</a>`
}
for (const link of all('.social a, .analysis a, .projectLinks a')) {
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.title = 'Opens in a new tab'
}
const email = $('#email').textContent
$('#copy').onclick = async function () {
  try {
    await navigator.clipboard.writeText(email)
    this.textContent = 'Copied!'
  } catch {
    getSelection().selectAllChildren($('#email'))
    this.textContent = 'Email selected — copy manually'
  }
  setTimeout(() => this.textContent = 'Copy email', 3000)
}
const form = $('form'), message = $('textarea')
message.oninput = () => message.setCustomValidity(message.value.trim() ? '' : 'Please enter a message.')
form.onsubmit = event => {
  event.preventDefault()
  const [name, reply] = form.elements
  const body = message.value.trim() + '\n\n' + name.value.trim() + '\n' + reply.value
  const subject = 'Portfolio enquiry from ' + name.value.trim()
  $('#draftText').textContent = 'To: ' + email + '\nSubject: ' + subject + '\n\n' + body
  $('#gmail').href = 'https://mail.google.com/mail/?' + new URLSearchParams({ view: 'cm', fs: '1', to: email, su: subject, body })
  $('#mailApp').href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  $('#copyDraft').textContent = 'Copy draft'
  $('#draft').showModal()
}
$('#editDraft').onclick = () => $('#draft').close()
$('#copyDraft').onclick = async function () {
  const draft = $('#draftText')
  try {
    await navigator.clipboard.writeText(draft.textContent)
    this.textContent = 'Copied!'
  } catch {
    getSelection().selectAllChildren(draft)
    this.textContent = 'Draft selected — copy manually'
  }
}

