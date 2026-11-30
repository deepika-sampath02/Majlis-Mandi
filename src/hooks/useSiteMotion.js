import { useEffect } from 'react'

// Motion for everything BELOW the hero (kept from the original Majlis Mandi page):
// scroll reveals, count-up numbers, word-by-word statement, parallax arches,
// scrubbed marquee + reviews rail, cursor-following dish preview, nav state.
// The hero itself is driven by GSAP ScrollTrigger in Hero.jsx.
export default function useSiteMotion() {
  useEffect(() => {
    const $ = (s) => document.querySelector(s)
    const $$ = (s) => [].slice.call(document.querySelectorAll(s))
    const lerp = (a, b, t) => a + (b - a) * t
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

    // reveal on view
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.15 }
    )
    $$('main .rv, main .mask').forEach((e) => io.observe(e))

    // count up
    const cio = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return
        cio.unobserve(e.target)
        const to = +e.target.dataset.count
        const t0 = performance.now()
        const tick = (n) => {
          const k = clamp((n - t0) / 1600, 0, 1)
          e.target.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + '+'
          if (k < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }),
      { threshold: 0.6 }
    )
    $$('[data-count]').forEach((e) => cio.observe(e))

    // anchors (delegated) + dish preview
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const h = a.getAttribute('href')
      const t = h.length > 1 && document.querySelector(h)
      if (!t) return
      e.preventDefault()
      window.scrollTo({ top: h === '#home' ? 0 : t.getBoundingClientRect().top + window.scrollY - 10, behavior: 'smooth' })
    }
    document.addEventListener('click', onClick)

    const peek = $('#peek'), pimg = $('#peekImg')
    const pm = { x: 0, y: 0, cx: 0, cy: 0 }
    const cleanups = []
    $$('.drow').forEach((r) => {
      const enter = () => { pimg.style.display = 'none'; pimg.src = r.dataset.img; peek.style.opacity = 1; peek.style.scale = '1' }
      const leave = () => { peek.style.opacity = 0; peek.style.scale = '.8' }
      r.addEventListener('mouseenter', enter); r.addEventListener('mouseleave', leave)
      cleanups.push(() => { r.removeEventListener('mouseenter', enter); r.removeEventListener('mouseleave', leave) })
    })
    const onMove = (e) => { pm.x = e.clientX; pm.y = e.clientY }
    addEventListener('mousemove', onMove)

    // per-frame scroll scene
    const words = $$('#stmt .w')
    const stmt = $('#stmt'), marq = $('#marq'), ar1 = $('#ar1'), ar2 = $('#ar2')
    const nav = $('#nav'), pillLinks = $$('#pill a')
    const secs = ['home', 'about', 'dishes', 'menu', 'contact'].map((id) => document.getElementById(id))
    let sy = scrollY, cy = sy, vh = innerHeight, vw = innerWidth, mobile = vw < 960, raf
    const onResize = () => { vh = innerHeight; vw = innerWidth; mobile = vw < 960 }
    const onScroll = () => { sy = scrollY }
    addEventListener('resize', onResize)
    addEventListener('scroll', onScroll, { passive: true })
    const off = (el) => { const r = el.getBoundingClientRect(); return (r.top + r.height / 2 - vh / 2) / vh }

    const frame = () => {
      cy = lerp(cy, sy, 0.085)
      if (words.length) {
        const r = stmt.getBoundingClientRect()
        const k = clamp((vh * 0.8 - r.top) / (r.height + vh * 0.35), 0, 1)
        words.forEach((w, i) => w.classList.toggle('on', i / words.length < k * 1.08))
      }
      marq.style.transform = `translate3d(${-((cy * 0.7) % (marq.scrollWidth / 3))}px,0,0)`
      if (!mobile) {
        if (ar1) ar1.style.transform = `translate3d(0,${off(ar1) * -50}px,0)`
        if (ar2) ar2.style.transform = `translate3d(0,${off(ar2) * 70}px,0)`
      }

      pm.cx = lerp(pm.cx, pm.x, 0.14); pm.cy = lerp(pm.cy, pm.y, 0.14)
      peek.style.transform = `translate3d(${pm.cx + 30}px,${pm.cy - 140}px,0) rotate(${(pm.x - pm.cx) * 0.05}deg)`

      nav.classList.toggle('scrolled', sy > 60)
      let cur = 0
      secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < vh * 0.4) cur = i })
      pillLinks.forEach((a, i) => a.classList.toggle('on', i === cur))
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect(); cio.disconnect()
      document.removeEventListener('click', onClick)
      removeEventListener('mousemove', onMove)
      removeEventListener('resize', onResize)
      removeEventListener('scroll', onScroll)
      cleanups.forEach((f) => f())
    }
  }, [])
}
