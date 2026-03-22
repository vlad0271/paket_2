'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const materials = [
  {
    id: 'kraft',
    name: 'Крафт-бумага',
    tagline: 'Натуральность и экостиль',
    color: 'from-orange-50 to-amber-100',
    accent: '#FF8C42',
    desc: 'Плотная небелёная бумага из натуральной целлюлозы. Передаёт тепло и заботу о природе. Идеально для органики, ремёсел, эко-брендов.',
    specs: [
      { label: 'Плотность', value: '100–150 г/м²' },
      { label: 'Фактура', value: 'Натуральная, рельефная' },
      { label: 'Печать', value: 'Флексопечать, тиснение' },
      { label: 'Экологичность', value: '100% биоразлагаемый' },
    ],
    image: '/images/photo_2026-02-05_21-07-11.jpg',
    pill: 'Эко',
  },
  {
    id: 'coated',
    name: 'Мелованная бумага',
    tagline: 'Премиум и глянец',
    color: 'from-pink-50 to-rose-100',
    accent: '#FF5A87',
    desc: 'Гладкая бумага с покрытием, которое делает цвета насыщенными и яркими. Для люксовых брендов, ресторанов, fashion-бутиков.',
    specs: [
      { label: 'Плотность', value: '150–250 г/м²' },
      { label: 'Фактура', value: 'Гладкая, глянцевая / матовая' },
      { label: 'Печать', value: 'CMYK, УФ-лак, фольга' },
      { label: 'Отделка', value: 'Ламинация, тиснение' },
    ],
    image: '/images/photo_2026-02-05_21-06-04.jpg',
    pill: 'Премиум',
  },
]

export default function Materials() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const [flipped, setFlipped] = useState<string | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
        }
      )
      gsap.fromTo('.material-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: { trigger: '.material-card', start: 'top 75%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="materials" ref={sectionRef} className="py-32 bg-beige">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={titleRef} className="text-center mb-20 opacity-0">
          <span className="text-xs tracking-[0.4em] uppercase text-gold font-medium mb-4 block">
            Материалы
          </span>
          <h2 className="section-title text-brown-dark mb-6">
            Два характера —
            <br />
            <span className="text-gradient">одно качество</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Выберите материал под ваш бренд. Наведите на карточку, чтобы узнать подробности
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {materials.map(mat => (
            <div
              key={mat.id}
              className="material-card opacity-0"
              style={{ perspective: '1200px' }}
            >
              <div
                className="relative w-full cursor-pointer"
                style={{
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: flipped === mat.id ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  height: '500px',
                }}
                onClick={() => setFlipped(flipped === mat.id ? null : mat.id)}
              >
                {/* Front */}
                <div
                  className={`absolute inset-0 rounded-3xl overflow-hidden bg-gradient-to-br ${mat.color} border border-white/80`}
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute top-6 left-6 z-10">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
                      style={{ backgroundColor: mat.accent + '20', color: mat.accent, border: `1px solid ${mat.accent}40` }}>
                      {mat.pill}
                    </span>
                  </div>

                  <div className="absolute inset-0">
                    <Image
                      src={mat.image}
                      alt={mat.name}
                      fill
                      className="object-cover opacity-40"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white/90 via-white/60 to-transparent">
                    <h3 className="font-display text-3xl font-bold text-brown-dark mb-2">{mat.name}</h3>
                    <p className="text-brown-light text-sm mb-4">{mat.tagline}</p>
                    <div className="flex items-center gap-2 text-xs tracking-widest uppercase" style={{ color: mat.accent }}>
                      <span>Подробнее</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 rounded-3xl p-8 flex flex-col justify-between"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundColor: mat.accent,
                  }}
                >
                  <div>
                    <span className="text-white/60 text-xs tracking-widest uppercase font-medium">
                      {mat.name}
                    </span>
                    <h3 className="font-display text-3xl font-bold text-white mt-2 mb-6">{mat.tagline}</h3>
                    <p className="text-white/80 leading-relaxed mb-8">{mat.desc}</p>
                    <div className="grid grid-cols-2 gap-4">
                      {mat.specs.map(spec => (
                        <div key={spec.label} className="bg-white/10 rounded-2xl p-4">
                          <div className="text-white/60 text-xs uppercase tracking-widest mb-1">{spec.label}</div>
                          <div className="text-white font-medium text-sm">{spec.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-xs tracking-widest uppercase cursor-pointer">
                    <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span>Назад</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
