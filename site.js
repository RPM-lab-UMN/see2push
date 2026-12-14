const opening = document.getElementById('intro')
const openingVideo = opening.querySelector('video')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
let inView = false

function revealOpeningTitle() {
  opening.classList.remove('opening-pending')
}

function syncOpening() {
  if (reducedMotion.matches || !inView || document.hidden) {
    openingVideo.pause()
    revealOpeningTitle()
    return
  }
  openingVideo.play().catch(revealOpeningTitle)
}

// Count 700 ms of actual playback, even on slow connections.
function watchOpeningFrame() {
  if (!opening.classList.contains('opening-pending')) return
  if (openingVideo.currentTime >= 0.7) revealOpeningTitle()
  else if (!openingVideo.paused) requestAnimationFrame(watchOpeningFrame)
}
openingVideo.addEventListener('playing', watchOpeningFrame, { once: true })
openingVideo.addEventListener('error', revealOpeningTitle)
reducedMotion.addEventListener('change', syncOpening)
document.addEventListener('visibilitychange', syncOpening)
new IntersectionObserver(([entry]) => {
  inView = entry.intersectionRatio >= 0.12
  syncOpening()
}, { threshold: 0.12 }).observe(opening)

// Animate each content group on first entry, leaving it visible without JS.
if (!reducedMotion.matches) {
  const enter = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      enter.unobserve(entry.target)
      if (reducedMotion.matches || entry.target.matches(':target, :focus-within')) continue
      entry.target.animate([
        {opacity: 0, transform: 'translateY(10px)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {duration: 400, easing: 'ease-out'})
    }
  })
  document.querySelectorAll('.project-meta, #abstract, #rollouts .intro, .library-header, .section-heading, .method-steps, #student-ablations .reading-width, #teacher-training')
    .forEach(el => enter.observe(el))
}

const navLinks = [...document.querySelectorAll('.site-nav a[href]:not(.wordmark)')]
const sections = navLinks.map(link => document.querySelector(link.hash))
function updateSection() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const index = atEnd ? sections.length - 1 : sections.findLastIndex(s => s.getBoundingClientRect().top < innerHeight * .32)
  navLinks.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', updateSection, {passive:true})
window.addEventListener('resize', updateSection)
updateSection()

document.addEventListener('play', event => {
  if (event.target instanceof HTMLVideoElement) {
    for (const video of document.querySelectorAll('video')) {
      if (video !== event.target && !video.paused) video.pause()
    }
  }
}, true)

function initRollouts() {
  const section = document.querySelector('#rollouts')
  const player = section.querySelector('#player')
  const tiles = [...section.querySelectorAll('.chair-tile')]
  const filters = [...section.querySelectorAll('[data-filter]')]
  let visible = tiles
  let selected = tiles.find(tile => tile.href === player.src) || tiles[0]

  function select(tile, play = false) {
    if (selected !== tile || player.src !== tile.href) {
      player.pause()
      selected = tile
      const name = tile.querySelector('strong').textContent
      player.poster = tile.dataset.poster
      player.src = tile.href
      player.setAttribute('aria-label', name + ' rollout')
    }
    for (const item of tiles) item.setAttribute('aria-current', String(item === selected))
    section.querySelector('#position').value = (visible.indexOf(selected) + 1) + ' of ' + visible.length
    if (play) player.play().catch(() => player.focus({preventScroll: true}))
  }

  for (const tile of tiles) {
    tile.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
      event.preventDefault()
      select(tile, true)
      section.querySelector('.viewer').scrollIntoView({block: 'nearest'})
      player.focus({preventScroll: true})
    })
  }
  for (const button of filters) {
    button.addEventListener('click', () => {
      const type = button.dataset.filter
      for (const item of filters) item.setAttribute('aria-pressed', String(item === button))
      visible = tiles.filter(tile => type === 'all' || tile.dataset.type === type)
      for (const tile of tiles) tile.parentElement.hidden = !visible.includes(tile)
      select(visible.includes(selected) ? selected : visible[0])
    })
  }
  function move(delta) {
    const index = (visible.indexOf(selected) + delta + visible.length) % visible.length
    select(visible[index], !player.paused)
  }
  section.querySelector('#prev').addEventListener('click', () => move(-1))
  section.querySelector('#next').addEventListener('click', () => move(1))
  select(selected)
  section.querySelector('.filters').hidden = false
  section.querySelector('.viewer-actions').hidden = false
}
initRollouts()
