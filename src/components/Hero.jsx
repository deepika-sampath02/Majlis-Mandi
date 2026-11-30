import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scenes, ASSETS } from '../data'
import ImgLayer from './ImgLayer.jsx'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

// Scrubbed timeline. Slide i sits at t = i. The last stretch is the exit
// where the hero hands over to the rest of the page.
const N = scenes.length
const A = N - 1
const FINAL_DISH_HOLD = 0.8
const EXIT_START = A + FINAL_DISH_HOLD
const T = EXIT_START + 1.2
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const createEvenOrbit = (count, verticalScale) => {
  const steps = 720
  const arcLengths = new Float64Array(steps + 1)
  let perimeter = 0
  for (let i = 1; i <= steps; i++) {
    const previous = ((i - 1) / steps) * Math.PI * 2
    const current = (i / steps) * Math.PI * 2
    const dx = Math.sin(current) - Math.sin(previous)
    const dy = (Math.cos(current) - Math.cos(previous)) * verticalScale
    perimeter += Math.hypot(dx, dy)
    arcLengths[i] = perimeter
  }
  return (phaseDegrees) => Array.from({ length: count }, (_, i) => {
    const target = ((perimeter * i) / count + (perimeter * phaseDegrees) / 360) % perimeter
    let low = 0
    let high = steps
    while (low < high) {
      const middle = Math.floor((low + high) / 2)
      if (arcLengths[middle] < target) low = middle + 1
      else high = middle
    }
    if (low === 0) return 0
    const previousLength = arcLengths[low - 1]
    const segmentLength = arcLengths[low] - previousLength
    const segmentProgress = segmentLength ? (target - previousLength) / segmentLength : 0
    return ((low - 1 + segmentProgress) / steps) * Math.PI * 2
  })
}

export default function Hero({ ready = true }) {
  const root = useRef(null)
  const trigger = useRef(null)
  const introState = useRef(null)

  useLayoutEffect(() => {
    const normalizer = ScrollTrigger.isTouch
      ? ScrollTrigger.normalizeScroll({ allowNestedScroll: true })
      : null
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root.current)
      const isTouch = ScrollTrigger.isTouch
      const stage = q('.stage')[0]
      const spinEl = q('.platter-spin')[0]
      const foods = q('.food')
      const dots = q('.dot')
      const state = { spin: 0, tilt: 56, boost: 320 }
      const orbitCache = new Map()
      let stageWidth = 0
      let foodSizes = []

      const measure = () => {
        stageWidth = stage.offsetWidth
        foodSizes = foods.map((el) => [el.offsetWidth, el.offsetHeight])
      }

      // ---------- projection: places upright dishes on the rotating, tilted platter ----------
      const render = () => {
        const W = stageWidth
        const S = state.spin + state.boost
        const tilt = state.tilt
        const tiltRad = (tilt * Math.PI) / 180
        // platter itself: real CSS 3D (perspective on .stage), rotating around its own centre
        spinEl.style.transform = `rotateX(${tilt}deg) rotateZ(${S}deg)`
        const R = W * 0.32
        const tiltKey = Math.round(tilt)
        let orbit = orbitCache.get(tiltKey)
        if (!orbit) {
          orbit = createEvenOrbit(foods.length, Math.cos((tiltKey * Math.PI) / 180))
          orbitCache.set(tiltKey, orbit)
        }
        const angles = orbit(S)
        foods.forEach((el, i) => {
          const a = angles[i]
          const x = W / 2 + R * Math.sin(a)
          const y = W / 2 - R * Math.cos(a) * Math.cos(tiltRad)
          const front = (1 - Math.cos(a)) / 2 // 0 = back of platter, 1 = front
          const scale = 1 + 0.24 * front ** 5
          const [foodWidth, foodHeight] = foodSizes[i]
          el.style.transform = `translate3d(${x - foodWidth / 2}px, ${y - foodHeight / 2}px, 0) scale(${scale})`
          el.style.zIndex = String(10 + Math.round(front * 100))
        })
      }

      const updateDots = (progress) => {
        const idx = clamp(Math.floor(progress * T), 0, N - 1)
        dots.forEach((d, i) => d.classList.toggle('on', i === idx))
      }

      // ---------- master scrubbed timeline ----------
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: render,
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${T * window.innerHeight}`,
          pin: true,
          scrub: ScrollTrigger.isTouch ? true : 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => updateDots(self.progress),
        },
      })
      trigger.current = tl.scrollTrigger

      // 1) PLATTER: rotates about its own centre, driven by scroll. Tilt eases for depth.
      tl.to(state, { spin: T * (360 / ASSETS.foods.length), duration: T }, 0)
      tl.to(state, { tilt: 50, duration: A }, 0)
      tl.to(state, { tilt: 63, duration: T - A }, A)

      // 2) BACKGROUND: crossfade between scenes + its OWN parallax (different speeds/axes)
      const bgs = q('.bg-scene')
      for (let i = 1; i < N; i++) tl.to(bgs[i], { opacity: 1, duration: 0.7 }, i - 0.65)
      if (!isTouch) {
        tl.fromTo(q('.plaid.far'), { rotationX: 62, transformPerspective: 800, scale: 1.15, yPercent: 0 }, { rotationX: 47, scale: 1.8, yPercent: -16, duration: T }, 0)
        tl.fromTo(q('.plaid.near'), { x: 0, y: 0, scale: 1, rotation: 0 }, { x: -170, y: -90, scale: 1.4, rotation: -5, duration: T }, 0)
        tl.fromTo(q('.bg-glow'), { xPercent: -12, yPercent: 8, scale: 1 }, { xPercent: 16, yPercent: -14, scale: 1.7, duration: T }, 0)
        tl.fromTo(q('.bg-photo'), { scale: 1.1, yPercent: 0 }, { scale: 1.38, yPercent: -9, duration: T }, 0)
      }

      // 3) GIANT WORD + KICKER and 4) MENU CARD PANES: swap between slides
      const words = q('.word-set')
      const panes = q('.card-pane')
      gsap.set([...words.slice(1), ...panes.slice(1)], { autoAlpha: 0 })
      for (let i = 0; i < N - 1; i++) {
        const t0 = i + 0.75
        tl.to(words[i], isTouch
          ? { autoAlpha: 0, duration: 0.25 }
          : { yPercent: -40, autoAlpha: 0, duration: 0.25 }, t0)
        tl.fromTo(words[i + 1],
          isTouch ? { autoAlpha: 0 } : { yPercent: 45, autoAlpha: 0 },
          isTouch
            ? { autoAlpha: 1, duration: 0.25, immediateRender: false }
            : { yPercent: 0, autoAlpha: 1, duration: 0.25, immediateRender: false }, t0)
        tl.to(panes[i], isTouch
          ? { autoAlpha: 0, duration: 0.25 }
          : { rotationY: -28, x: -36, autoAlpha: 0, duration: 0.25 }, t0)
        tl.fromTo(panes[i + 1],
          isTouch ? { autoAlpha: 0 } : { rotationY: 28, x: 36, autoAlpha: 0 },
          isTouch
            ? { autoAlpha: 1, duration: 0.25, immediateRender: false }
            : { rotationY: 0, x: 0, autoAlpha: 1, duration: 0.25, immediateRender: false }, t0)
      }

      // 5) EXIT: platter swells, card/word leave, background settles into the next section colour
      tl.to(q('.stage-wrap'), { scale: 1.5, yPercent: -14, duration: 1 }, EXIT_START + 0.2)
      tl.to(words[N - 1], { yPercent: -30, autoAlpha: 0, duration: 0.5 }, EXIT_START + 0.25)
      tl.to(panes[N - 1], { autoAlpha: 0, duration: 0.3 }, EXIT_START + 0.25)
      tl.to(q('.card-wrap'), { yPercent: 40, autoAlpha: 0, duration: 0.6 }, EXIT_START + 0.25)
      tl.to(q('.bg-next'), { opacity: 1, duration: 0.8 }, EXIT_START + 0.4)
      tl.to([...q('.stage-wrap'), ...q('.scroll-hint')], { opacity: 0, duration: 0.5 }, EXIT_START + 0.7)

      // ---------- non-scroll motion (independent of the scrub) ----------
      // card: subtle 3D tilt that follows the pointer (independent of the platter)
      const card = q('.card')[0]
      let onMove
      let onLeave
      if (!isTouch) {
        const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' })
        const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' })
        onMove = (e) => {
          const r = card.getBoundingClientRect()
          ry(((e.clientX - r.left) / r.width - 0.5) * 12)
          rx(-((e.clientY - r.top) / r.height - 0.5) * 10)
        }
        onLeave = () => { rx(0); ry(0) }
        card.addEventListener('pointermove', onMove)
        card.addEventListener('pointerleave', onLeave)
      }

      const onRefresh = () => { measure(); render() }
      root.current.addEventListener('hero-render', render)
      ScrollTrigger.addEventListener('refresh', onRefresh)
      measure()
      render()
      updateDots(0)
      introState.current = state

      return () => {
        if (onMove) card.removeEventListener('pointermove', onMove)
        if (onLeave) card.removeEventListener('pointerleave', onLeave)
        root.current.removeEventListener('hero-render', render)
        ScrollTrigger.removeEventListener('refresh', onRefresh)
      }
    }, root)
    return () => {
      ctx.revert()
      if (normalizer) ScrollTrigger.normalizeScroll(false)
    }
  }, [])

  // Intro: runs once the page loader lifts. The platter spins in, headline and card reveal.
  useLayoutEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root.current)
      const state = introState.current
      if (state) gsap.to(state, { boost: 0, duration: 2.6, ease: 'power3.out', onUpdate: () => root.current.dispatchEvent(new Event('hero-render')) })
      const touchIntro = ScrollTrigger.isTouch
      gsap.from(q('.stage'), { scale: 0.7, autoAlpha: 0, duration: 1.6, ease: 'power3.out' })
      gsap.from(q('.word-set')[0], {
        ...(!touchIntro ? { yPercent: 60 } : {}),
        autoAlpha: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.2,
      })
      gsap.from(q('.card'), {
        ...(!touchIntro ? { rotationY: -42, rotationX: 12, x: -70, transformPerspective: 1000 } : {}),
        autoAlpha: 0,
        duration: 1.4,
        ease: 'power3.out',
        delay: 0.5,
      })
    }, root)
    return () => ctx.revert()
  }, [ready])

  // dots / arrows jump to a slide by scrolling to the matching point of the scrub
  const go = (i) => {
    const st = trigger.current
    if (!st) return
    const idx = clamp(i, 0, N - 1)
    const top = st.start + (st.end - st.start) * (idx / T) + 1
    window.scrollTo({ top, behavior: 'smooth' })
  }
  const current = () => {
    const st = trigger.current
    return st ? clamp(Math.round(st.progress * T), 0, N - 1) : 0
  }

  return (
    <section className="hero" ref={root} id="home">
      <div className="fixed-platter" aria-hidden="true">
        <ImgLayer file="dish-1.webp" className="fixed-platter-img" label="Chicken Mandi" />
      </div>

      {/* ===== layer 1: background (own parallax, separate from the platter) ===== */}
      <div className="bg" aria-hidden="true">
        {scenes.map((s, i) => (
          <div
            key={s.id}
            className="bg-scene"
            style={{
              opacity: i === 0 ? 1 : 0,
              '--c-light': s.theme.light,
              '--c-base': s.theme.base,
              '--c-dark': s.theme.dark,
              '--plaid': s.theme.plaid,
            }}
          >
            <div className="bg-glow" />
            <div className="plaid far" />
            <div className="plaid near" />
          </div>
        ))}
        <div className="bg-photo-wrap">
          <ImgLayer file={ASSETS.background} className="bg-photo" variant="bg" />
        </div>
        <div className="bg-vignette" />
        <div className="bg-grain" />
        <div className="bg-next" />
      </div>

      {/* ===== layer 2: giant word + kicker (swap per slide) ===== */}
      <div className="words" aria-hidden="true">
        {scenes.map((s) => (
          <div className="word-set" key={s.id} style={{ '--word': s.theme.word, '--n': s.word.length }}>
            <span className="w-kicker">{s.kicker}</span>
            <span className="w-word">{s.word}</span>
          </div>
        ))}
      </div>

      {/* ===== layer 3: platter + dishes (stage) ===== */}
      <div className="stage-wrap">
        <div className="stage">
          <div className="platter-shadow" />
          <div className="pedestal" />
          <div className="platter-spin">
            <ImgLayer file={ASSETS.platter} className="platter-img" variant="platter" label="hero-platter.png" />
            <div className="platter-center" aria-hidden="true" />
          </div>
          {ASSETS.foods.map((file, i) => (
            <div className="food" key={`${file}-${i}`}>
              <ImgLayer file={file} className="food-img" index={i} label={file} />
            </div>
          ))}
        </div>
      </div>

      {/* ===== layer 4: floating menu card (independent of the platter) ===== */}
      <div className="card-wrap">
        <div className="card">
          <div className="card-stack">
            {scenes.map((s, i) => (
              <article
                className="card-pane"
                key={s.id}
                style={{ '--btn-bg': s.theme.btnBg, '--btn-fg': s.theme.btnFg }}
              >
                <div className="card-top">
                  <span className="card-count">
                    {String(i + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')}
                  </span>
                  <span className="card-tag">{s.tag}</span>
                </div>
                <h2 className="card-name">{s.name}</h2>
                <p className="card-desc">{s.desc}</p>
                <div className="card-bottom">
                  <span className="card-price">{s.price}</span>
                  <button className="card-btn" type="button">
                    Add to order
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* ===== slide controls ===== */}
      <div className="controls">
        <button type="button" aria-label="Previous dish" onClick={() => go(current() - 1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <div className="dots">
          {scenes.map((s, i) => (
            <button key={s.id} type="button" className={`dot${i === 0 ? ' on' : ''}`} aria-label={`Show ${s.name}`} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" aria-label="Next dish" onClick={() => go(current() + 1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
      <div className="scroll-hint" aria-hidden="true"><i /> Scroll</div>
    </section>
  )
}
