const $ = s => document.querySelector(s)
const all = s => document.querySelectorAll(s)
const root = document.documentElement
const scheme = matchMedia('(prefers-color-scheme: dark)')
let preference = root.dataset.theme
function theme() {
  root.dataset.theme = preference || (scheme.matches ? 'dark' : 'light')
  $('#theme').setAttribute('aria-pressed', root.dataset.theme === 'dark')
}
theme()
scheme.onchange = theme
$('#theme').onclick = () => {
  preference = (preference || root.dataset.theme) === 'dark' ? 'light' : 'dark'
  if (document.startViewTransition && matchMedia('(prefers-reduced-motion:no-preference)').matches && !root.classList.contains('lite')) {
    const box = $('#theme').getBoundingClientRect()
    const x = box.left + box.width / 2, y = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    root.style.setProperty('--origin', x + 'px ' + y + 'px')
    root.style.setProperty('--radius', Math.ceil(radius) + 'px')
    document.startViewTransition(theme)
  } else theme()
  try { localStorage.theme = preference } catch { }
}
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
  const container = p.gallery?.length ? append($('#work'), 'div', '') : $('#work')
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
  append(card, 'p', p.demo ? 'Completed · Live' : 'Completed · Not deployed')
  if (p.description) append(card, 'p', p.description)
  if (p.stack.length) append(card, 'p', p.stack.join(' / '))
  if (p.repo) {
    const repo = append(card, 'a', 'GitHub repository ↗')
    repo.href = p.repo
    repo.className = 'repo'
  }
  else append(card, 'p', 'Repository link unavailable')
  if (p.demo) append(card, 'a', 'Live demo ↗').href = p.demo
}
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
  const link = document.createElement('a')
  link.href = portfolio.cv
  link.download = ''
  link.target = '_self'
  link.className = 'btn'
  link.textContent = $('#cv').textContent
  $('#cv').replaceWith(link)
  $('#cvNote').remove()
}
$('#year').textContent = new Date().getFullYear()
for (const group of all('.social')) {
  group.innerHTML = `<a href="https://github.com/Divyanshu433"><img class="logoBlack" src="assets/github-black.webp" alt="" width="21" height="21"><img class="logoWhite" src="assets/github-white.webp" alt="" width="21" height="21">GitHub ↗</a>
  <a href="https://linkedin.com/in/divyanshuuu"><img class="logoBlack" src="assets/linkedin-black.jpg" alt="" width="20" height="20"><img class="logoWhite" src="assets/linkedin-white.webp" alt="" width="20" height="20">LinkedIn ↗</a>`
}
for (const link of all('.social a, .analysis a, .repo')) {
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
form.onsubmit = e => {
  e.preventDefault()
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

