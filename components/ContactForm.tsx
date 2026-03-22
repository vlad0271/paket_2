'use client'

import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type FormData = {
  name: string
  phone: string
  material: string
  quantity: string
  comment: string
}

export default function ContactForm() {
  const sectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { opacity: 0, x: -50 },
        {
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
        }
      )
      gsap.fromTo(formRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 80%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const onSubmit = async (data: FormData) => {
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1200))
    setSubmitting(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-32 bg-beige">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Title & Info */}
          <div ref={titleRef} className="opacity-0">
            <span className="text-xs tracking-[0.4em] uppercase text-gold font-medium mb-4 block">
              Заказать пакеты
            </span>
            <h2 className="section-title text-brown-dark mb-6">
              Рассчитаем
              <br />
              <span className="text-gradient">за 10 минут</span>
            </h2>
            <p className="section-subtitle mb-10">
              Оставьте заявку и наш менеджер свяжется с вами, предложит варианты и рассчитает стоимость.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  ),
                  label: 'Телефон',
                  value: '+7 (495) 000-00-00',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  ),
                  label: 'Email',
                  value: 'info@ivpack.ru',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  ),
                  label: 'Производство',
                  value: 'г. Ивантеевка, Московская обл.',
                },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs tracking-widest uppercase text-brown-light mb-0.5">{item.label}</div>
                    <div className="text-brown-dark font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div ref={formRef} className="opacity-0">
            {submitted ? (
              <div className="bg-white rounded-3xl p-10 text-center shadow-xl">
                <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-brown-dark mb-3">Заявка отправлена!</h3>
                <p className="text-brown-light">
                  Наш менеджер свяжется с вами в течение 10 минут в рабочее время.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white rounded-3xl p-8 md:p-10 shadow-xl space-y-5"
              >
                <h3 className="font-display text-2xl font-bold text-brown-dark mb-2">Оставить заявку</h3>
                <p className="text-brown-light text-sm mb-6">Ответим в течение 10 минут в рабочее время</p>

                {/* Name */}
                <div>
                  <label className="text-xs tracking-widest uppercase text-brown-light mb-2 block">Ваше имя *</label>
                  <input
                    {...register('name', { required: 'Введите имя' })}
                    placeholder="Иван Иванов"
                    className={`w-full px-5 py-4 rounded-2xl border bg-cream/50 text-brown-dark placeholder-brown-light/50 outline-none transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold/20 ${
                      errors.name ? 'border-red-400' : 'border-beige'
                    }`}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="text-xs tracking-widest uppercase text-brown-light mb-2 block">Телефон *</label>
                  <input
                    {...register('phone', { required: 'Введите телефон', pattern: { value: /^[\+\d\s\-\(\)]{10,}$/, message: 'Некорректный номер' } })}
                    placeholder="+7 (___) ___-__-__"
                    type="tel"
                    className={`w-full px-5 py-4 rounded-2xl border bg-cream/50 text-brown-dark placeholder-brown-light/50 outline-none transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold/20 ${
                      errors.phone ? 'border-red-400' : 'border-beige'
                    }`}
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                </div>

                {/* Material */}
                <div>
                  <label className="text-xs tracking-widest uppercase text-brown-light mb-2 block">Материал</label>
                  <select
                    {...register('material')}
                    className="w-full px-5 py-4 rounded-2xl border border-beige bg-cream/50 text-brown-dark outline-none transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold/20 appearance-none cursor-pointer"
                  >
                    <option value="">Выберите материал</option>
                    <option value="kraft">Крафт-бумага</option>
                    <option value="coated">Мелованная бумага</option>
                    <option value="both">Оба варианта</option>
                    <option value="help">Помогите выбрать</option>
                  </select>
                </div>

                {/* Quantity */}
                <div>
                  <label className="text-xs tracking-widest uppercase text-brown-light mb-2 block">Тираж (штук)</label>
                  <select
                    {...register('quantity')}
                    className="w-full px-5 py-4 rounded-2xl border border-beige bg-cream/50 text-brown-dark outline-none transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold/20 appearance-none cursor-pointer"
                  >
                    <option value="">Выберите тираж</option>
                    <option value="100-500">100–500 штук</option>
                    <option value="500-1000">500–1 000 штук</option>
                    <option value="1000-5000">1 000–5 000 штук</option>
                    <option value="5000+">5 000+ штук</option>
                  </select>
                </div>

                {/* Comment */}
                <div>
                  <label className="text-xs tracking-widest uppercase text-brown-light mb-2 block">Комментарий</label>
                  <textarea
                    {...register('comment')}
                    placeholder="Размер пакета, пожелания по дизайну, особые требования..."
                    rows={3}
                    className="w-full px-5 py-4 rounded-2xl border border-beige bg-cream/50 text-brown-dark placeholder-brown-light/50 outline-none transition-all duration-300 focus:border-gold focus:ring-2 focus:ring-gold/20 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-5 rounded-2xl bg-brown-dark text-cream font-medium tracking-widest uppercase text-sm transition-all duration-300 hover:bg-gold hover:text-brown-dark disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {submitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-cream border-t-transparent rounded-full animate-spin" />
                      Отправляем...
                    </>
                  ) : (
                    <>
                      Отправить заявку
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-brown-light/60">
                  Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
