'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const segments = [
  {
    title: 'Ритейл и бутики',
    desc: 'Магазины одежды, ювелирные бутики, цветочные студии — упаковка, которая продолжает опыт покупки после кассы.',
    examples: ['Одежда и аксессуары', 'Ювелирные украшения', 'Цветочные магазины', 'Кондитерские'],
    image: '/images/photo_2026-02-05_21-05-38.jpg',
    color: 'bg-orange-50',
    accentColor: '#FF8C42',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
      </svg>
    ),
  },
  {
    title: 'Корпоративные заказы',
    desc: 'Корпоративные подарки, промо-акции, мероприятия. Пакет с вашим логотипом — это часть имиджа компании.',
    examples: ['Корпоративные подарки', 'Промо-мероприятия', 'Банки и финансы', 'Девелопмент'],
    image: '/images/photo_2026-02-05_21-07-07.jpg',
    color: 'bg-violet-50',
    accentColor: '#7C3AED',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    title: 'Рестораны и HoReCa',
    desc: 'Упаковка для вина, наборов, доставки. Первое впечатление от подарка начинается с пакета.',
    examples: ['Виноторговые компании', 'Рестораны и кафе', 'Гостиницы', 'Event-агентства'],
    image: '/images/photo_2026-03-04_19-59-22.jpg',
    color: 'bg-pink-50',
    accentColor: '#FF5A87',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
  },
]

export default function ForWho() {
  const sectionRef = useRef<HTMLElement>(null)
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

      gsap.fromTo('.segment-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: { trigger: '.segment-card', start: 'top 75%' }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={titleRef} className="opacity-0 text-center mb-20">
          <span className="text-xs tracking-[0.4em] uppercase text-gold font-medium mb-4 block">
            Для кого
          </span>
          <h2 className="section-title text-brown-dark mb-6">
            Ваш бренд —
            <br />
            <span className="text-gradient">наша упаковка</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Работаем с бизнесом любого размера — от небольших бутиков до федеральных корпораций
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {segments.map((seg, i) => (
            <div
              key={i}
              className="segment-card opacity-0 rounded-3xl overflow-hidden border border-beige hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 hover:-translate-y-2 group"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={seg.image}
                  alt={seg.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />
              </div>

              {/* Content */}
              <div className={`p-8 ${seg.color}`}>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 -mt-12 relative z-10 shadow-lg"
                  style={{ backgroundColor: seg.accentColor, color: 'white' }}
                >
                  {seg.icon}
                </div>

                <h3 className="font-display text-2xl font-bold text-brown-dark mb-3">{seg.title}</h3>
                <p className="text-brown-light text-sm leading-relaxed mb-6">{seg.desc}</p>

                <div className="flex flex-wrap gap-2">
                  {seg.examples.map(ex => (
                    <span
                      key={ex}
                      className="text-xs px-3 py-1.5 rounded-full border font-medium"
                      style={{
                        borderColor: seg.accentColor + '40',
                        color: seg.accentColor,
                        backgroundColor: seg.accentColor + '10'
                      }}
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-20 p-10 rounded-3xl bg-gradient-to-r from-beige via-amber-50 to-beige border border-gold/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-brown-dark mb-2">
              Готовы сделать заказ?
            </h3>
            <p className="text-brown-light">Получите расчёт стоимости за 10 минут</p>
          </div>
          <a href="#contact" className="btn-primary flex-shrink-0">
            Рассчитать стоимость
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
