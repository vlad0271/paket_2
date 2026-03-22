'use client'

import { useEffect, useRef, Suspense, lazy } from 'react'
import gsap from 'gsap'

const Spline = lazy(() => import('@splinetool/react-spline'))

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const splineWrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo(badgeRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    )
    .fromTo(headlineRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.2'
    )
    .fromTo(subRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    )
    .fromTo(splineWrapRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
      '-=1.2'
    )
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Background festive blobs */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-pink-200/40 to-orange-100/30 -translate-y-1/3 translate-x-1/3 pointer-events-none blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-violet-200/40 to-pink-100/30 -translate-x-1/4 translate-y-1/4 pointer-events-none blur-3xl" />
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full bg-amber-100/20 pointer-events-none blur-2xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text */}
        <div className="relative z-10">
          <div ref={badgeRef} className="opacity-0 inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-xs tracking-widest uppercase text-brown-mid font-medium">
              Производство в Ивантеевке
            </span>
          </div>

          <h1
            ref={headlineRef}
            className="opacity-0 font-display text-5xl md:text-6xl xl:text-7xl font-bold text-brown-dark leading-[1.05] mb-6"
          >
            Упаковка,{' '}
            <span className="text-gradient">которую</span>
            <br />
            замечают
          </h1>

          <p
            ref={subRef}
            className="opacity-0 text-lg md:text-xl text-brown-light leading-relaxed mb-10 max-w-lg"
          >
            Подарочные пакеты из крафт и мелованной бумаги.
            Ручная сборка. Нанесение вашего логотипа.
            Любые размеры и тиражи.
          </p>

          <div ref={ctaRef} className="opacity-0 flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary">
              Рассчитать стоимость
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#gallery" className="btn-outline">
              Смотреть работы
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 flex gap-10">
            {[
              { num: '500+', label: 'клиентов' },
              { num: '15', label: 'лет опыта' },
              { num: '10M+', label: 'пакетов' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-brown-dark">{stat.num}</div>
                <div className="text-xs tracking-widest uppercase text-brown-light mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Spline 3D */}
        <div
          ref={splineWrapRef}
          className="opacity-0 relative h-[500px] lg:h-[650px] rounded-3xl overflow-hidden"
        >
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center bg-beige rounded-3xl">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                <span className="text-sm text-brown-light tracking-widest">Загрузка 3D...</span>
              </div>
            </div>
          }>
            <Spline
              scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
              style={{ width: '100%', height: '100%' }}
            />
          </Suspense>

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-cream/30 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs tracking-widest uppercase text-brown-light">Листай вниз</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent animate-pulse" />
      </div>
    </section>
  )
}
