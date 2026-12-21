import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plus,
  X,
} from 'lucide-react'
import { formatPrice, products } from '../data/products'
import type { Product } from '../data/products'
import '../App.css'

type FormStatus = 'idle' | 'error' | 'ready'

const navItems = [
  { href: '#catalog', label: 'Продукция' },
  { href: '#selection', label: 'Сравнение' },
  { href: '#technology', label: 'Технология' },
  { href: '#contacts', label: 'Контакты' },
]

const adhesives = ['ms-pro', 'ms-spc', 'pu-2k'].map(id => products.find(product => product.id === id)!)
const comparisonRows: { label: string; value: (product: Product) => string }[] = [
  { label: 'Назначение', value: product => product.short },
  { label: 'Технология', value: product => product.kind },
  { label: 'Расход', value: product => product.specs.find(spec => spec.label === 'Расход')?.value || '—' },
  { label: 'Время работы', value: product => product.specs.find(spec => ['Открытое время', 'Время работы'].includes(spec.label))?.value || '—' },
  { label: 'Фасовка', value: product => product.pack },
  { label: 'Стоимость', value: product => formatPrice(product.price) },
]

const faq = [
  {
    question: 'Какой клей выбрать для SPC и LVT?',
    answer: 'Для ПВХ-плитки, кварцвинила, LVT, SPC, WPC и EPC предназначен MS-SPC. Расход по данным действующего каталога — 300–500 г/м². Совместимость с конкретным покрытием и основанием перед заказом подтвердит специалист.',
  },
  {
    question: 'Чем MS-PRO отличается от PU-2K?',
    answer: 'MS-PRO — однокомпонентный MS-полимерный состав, готовый к применению. PU-2K требует смешивания компонентов A и B в соотношении 8:1. Выбор зависит от покрытия, основания и предпочтительной технологии монтажа.',
  },
  {
    question: 'Обязательно ли использовать грунт?',
    answer: 'Primer PU Eco укрепляет основание, улучшает адгезию и снижает расход клея. Необходимость и число слоёв зависят от типа и состояния основания; перед работой важно сделать тестовое нанесение.',
  },
  {
    question: 'Как получить консультацию или заказать?',
    answer: 'Выберите продукт на витрине и подготовьте запрос через форму. Она сформирует письмо на info@parket-pro.com, которое вы отправите из своей почтовой программы. Для срочного подбора позвоните +7 499 648-87-77.',
  },
]

const process = [
  { step: 'Подготовить', product: 'Primer PU Eco', image: './images/primer-pu.webp', text: 'Оценить, очистить и укрепить основание. Проверить влажность и выполнить грунтование по инструкции.' },
  { step: 'Соединить', product: 'MS-PRO · MS-SPC · PU-2K', image: './images/ms-spc.webp', text: 'Выбрать состав и шпатель. Наносить на участок, который можно закрыть за открытое время клея.' },
  { step: 'Завершить', product: 'Cleaner', image: './images/cleaner.webp', text: 'Выдержать время отверждения и аккуратно удалить следы клея с поверхности и инструментов.' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedId, setSelectedId] = useState('ms-pro')
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)
  const [activeImage, setActiveImage] = useState(0)
  const [form, setForm] = useState({ name: '', phone: '', product: '', message: '' })
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')

  const selectedProduct = products.find(product => product.id === selectedId)!
  const mailto = `mailto:info@parket-pro.com?subject=${encodeURIComponent(`Запрос FESTACOL — ${form.product || 'подбор продукта'}`)}&body=${encodeURIComponent(`Имя: ${form.name}\nТелефон: ${form.phone}\nПродукт: ${form.product}\nЗадача: ${form.message || 'Не указана'}`)}`

  useEffect(() => {
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeMenu)
    return () => window.removeEventListener('keydown', closeMenu)
  }, [])

  const openProduct = (product: Product) => {
    setActiveImage(0)
    setDetailProduct(product)
  }

  const requestProduct = (product: Product) => {
    setForm(current => ({ ...current, product: product.name }))
    setFormStatus('idle')
    setDetailProduct(null)
    window.setTimeout(() => {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      document.querySelector('#contacts')?.scrollIntoView({ behavior })
    }, 100)
  }

  const updateForm = (field: keyof typeof form, value: string) => {
    setForm(current => ({ ...current, [field]: value }))
    setFormStatus('idle')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const phoneDigits = form.phone.replace(/\D/g, '')
    if (form.name.trim().length < 2 || phoneDigits.length < 10 || !form.product) {
      setFormStatus('error')
      return
    }
    setFormStatus('ready')
  }

  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержанию</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#main" aria-label="FESTACOL — к началу страницы" onClick={() => setMenuOpen(false)}>
            <img src="./images/logo-forest.png" alt="FESTACOL" width="500" height="108" />
          </a>
          <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
            {navItems.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
            <a className="mobile-phone" href="tel:+74996488777">+7 499 648-87-77</a>
          </nav>
          <a className="header-cta" href="#selection">Сравнить клеи<ArrowUpRight size={18} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="section-shell hero-inner">
            <div className="hero-meta"><span>FESTACOL / PROFESSIONAL</span><span>Клеевые системы для напольных покрытий</span></div>
            <div className="hero-main">
              <div className="hero-copy">
                <h1 id="hero-title">Клей,<br />который<br /><span>держит.</span></h1>
                <p className="hero-lead">Паркет, инженерная доска, SPC и LVT. Одна система для подготовки, монтажа и финишной очистки.</p>
                <div className="hero-actions">
                  <a className="button button--dark" href="#catalog">Выбрать состав<ArrowRight size={19} /></a>
                  <a className="hero-link" href="#technology">Как работает система<ArrowDown size={18} /></a>
                </div>
              </div>
              <div className="hero-visual">
                <span className="hero-ms" aria-hidden="true">MS</span>
                <div className="hero-rings" aria-hidden="true"><i /><i /><i /></div>
                <img className="hero-product" src="./images/ms-pro-cut.webp" alt="Клей FESTACOL MS-PRO, банка 7 кг" width="1274" height="1126" fetchPriority="high" />
                <div className="hero-time"><strong>40–50</strong><span>минут<br />открытое время</span></div>
                <span className="hero-product-label">MS-PRO <i /> 7 КГ</span>
              </div>
            </div>
            <div className="hero-bottom">
              <div><strong>MS + PU</strong><span>две технологии сцепления</span></div>
              <div><strong>05</strong><span>продуктов для полного цикла</span></div>
              <a href="tel:+74996488777"><strong>+7 499 648-87-77</strong><span>подбор в PARKETPRO</span></a>
            </div>
          </div>
        </section>

        <div className="brand-ticker" aria-label="Линейка FESTACOL">
          <div className="section-shell"><span>MS-PRO</span><i /> <span>MS-SPC</span><i /> <span>PRIMER PU ECO</span><i /> <span>PU-2K</span><i /> <span>CLEANER</span></div>
        </div>

        <section className="catalog" id="catalog" aria-labelledby="catalog-title">
          <div className="section-shell">
            <div className="catalog-heading">
              <p className="section-label">Витрина продукции</p>
              <h2 id="catalog-title">Выберите<br />свой состав.</h2>
              <p>Пять продуктов — от грунтования до очистки. Переключайте названия, чтобы сравнить назначение, фасовку и основные параметры.</p>
            </div>
            <div className="product-explorer">
              <div className="product-tabs" role="group" aria-label="Выбор продукта FESTACOL">
                {products.map((product, index) => (
                  <button key={product.id} type="button" aria-pressed={selectedId === product.id} onClick={() => setSelectedId(product.id)}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{product.name}</strong>
                    <small>{product.pack}</small>
                    <ArrowUpRight />
                  </button>
                ))}
              </div>
              <div className="product-spotlight" aria-live="polite">
                <button className="spotlight-image" type="button" onClick={() => openProduct(selectedProduct)} aria-label={`Открыть ${selectedProduct.name}`}>
                  <span>{selectedProduct.category}</span>
                  <img src={selectedProduct.images[0].src} alt={selectedProduct.images[0].alt} width="1400" height="1400" loading="lazy" />
                  <small>Нажмите, чтобы увидеть детали<Plus size={15} /></small>
                </button>
                <div className="spotlight-content">
                  <p className="spotlight-kind">{selectedProduct.kind}</p>
                  <h3>{selectedProduct.name}</h3>
                  <p className="spotlight-description">{selectedProduct.description}</p>
                  <div className="spotlight-specs">
                    {selectedProduct.specs.map(spec => <div key={spec.label}><span>{spec.label}</span><strong>{spec.value}</strong></div>)}
                  </div>
                  <div className="spotlight-buy"><span>{selectedProduct.pack}</span><strong>{formatPrice(selectedProduct.price)}</strong></div>
                  <div className="spotlight-actions">
                    <button className="button button--dark" type="button" onClick={() => openProduct(selectedProduct)}>Все характеристики<ArrowRight size={18} /></button>
                    <button className="request-button" type="button" onClick={() => requestProduct(selectedProduct)}>Запросить<ArrowUpRight size={18} /></button>
                  </div>
                </div>
              </div>
            </div>
            <p className="price-note">Цены и характеристики перенесены с действующего сайта FESTACOL. Актуальность, наличие и совместимость подтвердите у PARKETPRO перед заказом и применением.</p>
          </div>
        </section>

        <section className="comparison" id="selection" aria-labelledby="comparison-title">
          <div className="section-shell">
            <div className="comparison-heading">
              <p className="section-label section-label--light">Сравнение клеев</p>
              <h2 id="comparison-title">Три состава.<br />Разные задачи.</h2>
              <p>Сопоставьте основные параметры перед выбором. Окончательную совместимость с покрытием и основанием подтвердит специалист.</p>
            </div>
            <div className="comparison-table-wrap">
              <table className="comparison-table">
                <caption className="visually-hidden">Сравнение клеев FESTACOL MS-PRO, MS-SPC и PU-2K</caption>
                <thead><tr><th scope="col">Параметр</th>{adhesives.map(product => <th scope="col" key={product.id}><strong>{product.name}</strong><button type="button" onClick={() => openProduct(product)}>Открыть<ArrowUpRight size={16} /></button></th>)}</tr></thead>
                <tbody>
                  {comparisonRows.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{adhesives.map(product => <td key={product.id} data-product={product.name}>{row.value(product)}</td>)}</tr>)}
                </tbody>
              </table>
            </div>
            <a className="comparison-help" href="#contacts">Не уверены в выборе? Обсудим задачу<ArrowRight /></a>
          </div>
        </section>

        <section className="technology" id="technology" aria-labelledby="technology-title">
          <div className="section-shell">
            <div className="technology-heading">
              <p className="section-label">Технология FESTACOL</p>
              <h2 id="technology-title">Не просто клей.<br />Полный цикл работ.</h2>
              <p>Качество покрытия зависит от всей последовательности: основание, правильное нанесение и аккуратный финиш.</p>
            </div>
            <div className="process-line">
              {process.map((item, index) => (
                <article key={item.step}>
                  <div className="process-image"><span>{String(index + 1).padStart(2, '0')}</span><img src={item.image} alt={`FESTACOL ${item.product}`} width="1400" height="1400" loading="lazy" /></div>
                  <p className="process-product">{item.product}</p>
                  <h3>{item.step}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contacts" id="contacts" aria-labelledby="contacts-title">
          <div className="section-shell contacts-inner">
            <div className="contacts-copy">
              <p className="section-label section-label--light">PARKETPRO · Москва</p>
              <h2 id="contacts-title">Есть задача?<br />Подберём систему.</h2>
              <p>Опишите покрытие и основание. Форма подготовит письмо — вы проверите его перед отправкой через свою почтовую программу.</p>
              <div className="contact-links">
                <a href="tel:+74996488777"><Phone /><span><small>Позвонить</small>+7 499 648-87-77</span></a>
                <a href="mailto:info@parket-pro.com"><Mail /><span><small>Написать</small>info@parket-pro.com</span></a>
                <div><MapPin /><span><small>Город</small>Москва</span></div>
                <div><Clock3 /><span><small>Режим работы</small>пн–пт 09:30–19:00<br />сб–вс 09:30–17:00</span></div>
              </div>
            </div>
            <form className="request-form" onSubmit={handleSubmit} noValidate>
              <span className="form-title">Запрос на подбор</span>
              <label>Ваше имя<input value={form.name} onChange={event => updateForm('name', event.target.value)} placeholder="Как к вам обращаться" autoComplete="name" required /></label>
              <label>Телефон<input type="tel" value={form.phone} onChange={event => updateForm('phone', event.target.value)} placeholder="+7 999 000-00-00" autoComplete="tel" required /></label>
              <label>Продукт<span className="select-wrap"><select value={form.product} onChange={event => updateForm('product', event.target.value)} required><option value="" disabled>Выберите продукт</option><option value="Нужна консультация">Нужна консультация</option>{products.map(product => <option key={product.id} value={product.name}>{product.name}</option>)}</select><ArrowRight /></span></label>
              <label>Задача<textarea rows={3} value={form.message} onChange={event => updateForm('message', event.target.value)} placeholder="Покрытие, площадь, основание" /></label>
              {formStatus === 'error' && <p className="form-message form-message--error" role="alert">Укажите имя, телефон не короче 10 цифр и выберите продукт.</p>}
              {formStatus === 'ready' && <div className="form-message form-message--success" role="status"><CheckCircle2 /><p><strong>Запрос подготовлен.</strong><br />Откройте письмо и отправьте его через свою почту.</p><a className="button button--dark" href={mailto}>Открыть письмо<Mail size={18} /></a></div>}
              <button className="button button--dark form-submit" type="submit">Подготовить запрос<ArrowRight /></button>
              <small className="form-hint">Данные никуда не отправляются автоматически.</small>
            </form>
          </div>
          <div className="section-shell contact-faq">
            <div><p className="section-label section-label--light">Перед монтажом</p><h2>Вопросы<br />по делу.</h2></div>
            <div className="faq-list">
              {faq.map(item => <details key={item.question}><summary>{item.question}<Plus /></summary><p>{item.answer}</p></details>)}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="footer-brand" href="#main" aria-label="FESTACOL — наверх">FESTACOL<small>Professional flooring systems</small></a>
          <nav aria-label="Навигация в подвале">{navItems.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
          <a className="footer-top" href="#main">Наверх<ArrowUpRight /></a>
          <p>© 2026 FESTACOL · PARKETPRO</p>
        </div>
      </footer>

      <Dialog.Root open={detailProduct !== null} onOpenChange={open => { if (!open) setDetailProduct(null) }}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="product-dialog">
            {detailProduct && <>
              <Dialog.Close className="dialog-close" aria-label="Закрыть окно"><X /></Dialog.Close>
              <div className="dialog-gallery">
                <div className="dialog-image"><img src={detailProduct.images[activeImage].src} alt={detailProduct.images[activeImage].alt} width="1400" height="1400" /></div>
                <div className="dialog-thumbnails" aria-label="Ракурсы продукта">
                  {detailProduct.images.map((image, index) => <button key={image.src} type="button" aria-label={`Показать фото ${index + 1} — ${detailProduct.name}`} aria-pressed={activeImage === index} onClick={() => setActiveImage(index)}><img src={image.src} alt="" width="1400" height="1400" /></button>)}
                </div>
              </div>
              <div className="dialog-content">
                <p className="section-label">Техническая карточка</p>
                <Dialog.Title>{detailProduct.name}</Dialog.Title>
                <Dialog.Description>{detailProduct.kind}</Dialog.Description>
                <p className="dialog-description">{detailProduct.description}</p>
                <div className="dialog-meta"><div><span>Фасовка</span><strong>{detailProduct.pack}</strong></div><div><span>Стоимость</span><strong>{formatPrice(detailProduct.price)}</strong></div></div>
                <div className="dialog-specs">{detailProduct.specs.map(spec => <div key={spec.label}><span>{spec.label}</span><strong>{spec.value}</strong></div>)}</div>
                <h3>Область применения</h3>
                <ul>{detailProduct.suitable.map(item => <li key={item}><Check />{item}</li>)}</ul>
                <div className="dialog-features">{detailProduct.features.map(item => <span key={item}>{item}</span>)}</div>
                <details className="application-details"><summary>Порядок применения<Plus /></summary><ol>{detailProduct.application.map(step => <li key={step}>{step}</li>)}</ol></details>
                <p className="dialog-note">Перед работой проверьте полную инструкцию производителя. Условия и совместимость подтвердите у специалиста.</p>
                <button className="button button--dark" type="button" onClick={() => requestProduct(detailProduct)}>Запросить продукт<ArrowRight /></button>
              </div>
            </>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
