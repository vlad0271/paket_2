export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brown-dark text-white/60 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <div className="font-display text-2xl font-bold text-white tracking-tight">
                Ивантеевская
              </div>
              <div className="text-xs tracking-[0.3em] text-gold uppercase font-medium">
                упаковка
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Производство подарочных пакетов из крафт и мелованной бумаги. Ручная сборка. Нанесение логотипа.
            </p>
            <div className="flex gap-3">
              {/* Telegram */}
              <a href="#" aria-label="Telegram" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-gold hover:text-brown-dark transition-all duration-300">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z" />
                </svg>
              </a>
              {/* WhatsApp */}
              <a href="#" aria-label="WhatsApp" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-gold hover:text-brown-dark transition-all duration-300">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-medium tracking-widest uppercase text-xs mb-6">Навигация</h4>
            <ul className="space-y-3">
              {[
                { label: 'О нас', href: '#features' },
                { label: 'Материалы', href: '#materials' },
                { label: 'Портфолио', href: '#gallery' },
                { label: 'Как это работает', href: '#process' },
                { label: 'Оставить заявку', href: '#contact' },
              ].map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm hover:text-gold transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white font-medium tracking-widest uppercase text-xs mb-6">Контакты</h4>
            <div className="space-y-4 text-sm">
              <div>
                <div className="text-gold text-xs uppercase tracking-widest mb-1">Телефон</div>
                <a href="tel:+74950000000" className="hover:text-white transition-colors">+7 (495) 000-00-00</a>
              </div>
              <div>
                <div className="text-gold text-xs uppercase tracking-widest mb-1">Email</div>
                <a href="mailto:info@ivpack.ru" className="hover:text-white transition-colors">info@ivpack.ru</a>
              </div>
              <div>
                <div className="text-gold text-xs uppercase tracking-widest mb-1">Адрес</div>
                <p>г. Ивантеевка,<br />Московская область</p>
              </div>
              <div>
                <div className="text-gold text-xs uppercase tracking-widest mb-1">Режим работы</div>
                <p>Пн–Пт: 9:00–18:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            © {year} ООО «Ивантеевская упаковка». Все права защищены.
          </p>
          <div className="flex gap-6 text-xs">
            <a href="#" className="hover:text-gold transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-gold transition-colors">Реквизиты</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
