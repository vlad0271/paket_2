'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const galleryImages = [
  { src: '/images/image1.jpg', brand: 'так и ходи', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-05-30.jpg', brand: 'так и ходи', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-05-38.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-05-46.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-05-55.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-05-59.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-06-04.jpg', brand: 'BRERA', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-06-09.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-06-13.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-06-17.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-06-22.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-06-26.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-06-32.jpg', brand: 'M13', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-06-37.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-06-41.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-06-46.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-06-50.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-06-54.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-06-58.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-07-02.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-07-07.jpg', brand: 'РЖД', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-07-11.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-07-15.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-07-20.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-07-23.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-07-27.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-02-05_21-07-31.jpg', brand: 'Клиент', type: 'Мелованная' },
  { src: '/images/photo_2026-02-05_21-07-35.jpg', brand: 'Клиент', type: 'Крафт' },
  { src: '/images/photo_2026-03-04_19-59-22.jpg', brand: 'Signature Drinx', type: 'Мелованная' },
  { src: '/images/photo_2026-03-04_19-59-31.jpg', brand: 'Клиент', type: 'Мелованная' },
]

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
        }
      )

      const track = trackRef.current
      if (!track) return

      const totalWidth = track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })

      gsap.fromTo('.gallery-card',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1, scale: 1, duration: 0.6, stagger: 0.05, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-12">
        <div ref={titleRef} className="opacity-0 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs tracking-[0.4em] uppercase text-gold font-medium mb-4 block">
              Портфолио
            </span>
            <h2 className="section-title text-brown-dark">
              Наши работы —
              <br />
              <span className="text-gradient">в деталях</span>
            </h2>
          </div>
          <p className="section-subtitle max-w-sm text-right">
            {galleryImages.length}+ реализованных проектов<br />
            для брендов по всей России
          </p>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="flex gap-6 pl-6 lg:pl-12 pr-24"
        style={{ width: 'max-content' }}
      >
        {galleryImages.map((img, i) => (
          <div
            key={i}
            className="gallery-card opacity-0 relative flex-shrink-0 group cursor-pointer"
            style={{ width: i % 3 === 0 ? '380px' : '300px', height: '420px' }}
          >
            <div className="w-full h-full rounded-3xl overflow-hidden relative">
              <Image
                src={img.src}
                alt={`Пакет для ${img.brand}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="380px"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <div className="text-white/60 text-xs tracking-widest uppercase mb-1">{img.type}</div>
                <div className="text-white font-display text-xl font-bold">{img.brand}</div>
              </div>
            </div>
            {/* Type badge */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5">
              <span className="text-xs font-medium text-brown-mid">{img.type}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-32">
        <div className="flex items-center gap-3 text-brown-light">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
          <span className="text-sm tracking-widest uppercase">Прокручивайте страницу для просмотра галереи</span>
        </div>
      </div>
    </section>
  )
}
