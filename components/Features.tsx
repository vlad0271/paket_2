'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
      </svg>
    ),
    title: 'Ручная сборка',
    desc: 'Каждый пакет собирается вручную мастерами с многолетним опытом. Идеальные углы, ровные швы, безупречная отделка.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Своё производство',
    desc: 'Завод расположен в Ивантеевке. Полный цикл производства — от раскроя бумаги до упаковки готовой продукции.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: 'Печать логотипа',
    desc: 'Флексопечать, шелкография, тиснение фольгой, УФ-лак. Передаём ваш бренд с точностью до цвета и детали.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
      </svg>
    ),
    title: 'Любые размеры',
    desc: 'Стандартные форматы или нестандартные — сделаем под ваш продукт. Минимальный тираж от 100 штук.',
  },
]

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
        }
      )

      gsap.fromTo('.feature-card',
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: cardsRef.current, start: 'top 75%' }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={titleRef} className="text-center mb-20 opacity-0">
          <span className="text-xs tracking-[0.4em] uppercase text-gold font-medium mb-4 block">
            Почему выбирают нас
          </span>
          <h2 className="section-title text-brown-dark mb-6">
            Качество в каждой
            <br />
            <span className="text-gradient">детали</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Мы не просто делаем пакеты — мы создаём первое впечатление о вашем бренде
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="feature-card opacity-0 group p-8 bg-white rounded-3xl border border-beige hover:border-gold/40 hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 hover:-translate-y-2 cursor-default"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                {f.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-brown-dark mb-3">{f.title}</h3>
              <p className="text-brown-light text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Ticker */}
        <div className="mt-24 overflow-hidden">
          <div className="flex gap-12 animate-[ticker_20s_linear_infinite]" style={{ width: 'max-content' }}>
            {[...Array(2)].map((_, ri) => (
              ['Крафт-бумага', 'Мелованная бумага', 'Ручная сборка', 'Печать логотипа', 'Тиснение фольгой', 'Любой тираж', 'Быстрая доставка', 'Крафт-бумага', 'Мелованная бумага', 'Ручная сборка'].map((t, i) => (
                <span key={`${ri}-${i}`} className="flex items-center gap-6 text-2xl font-display font-bold text-brown-dark/10 whitespace-nowrap">
                  {t}
                  <span className="text-gold text-lg">🎁</span>
                </span>
              ))
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
