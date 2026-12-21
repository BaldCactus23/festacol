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
  Package,
  Phone,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react'
import { formatPrice, products } from '../data/products'
import type { Product, ProductCategory } from '../data/products'
import '../App.css'

type Filter = 'Все' | ProductCategory
type FormStatus = 'idle' | 'error' | 'ready'

const navItems = [
  { href: '#about', label: 'Философия' },
  { href: '#catalog', label: 'Продукция' },
  { href: '#selection', label: 'Подбор' },
  { href: '#contacts', label: 'Контакты' },
]

const filters: { name: Filter; count: string }[] = [
  { name: 'Все', count: '05' },
  { name: 'Клеи', count: '03' },
  { name: 'Грунты', count: '01' },
  { name: 'Очистка', count: '01' },
]

const recommendations = [
  { title: 'Паркет и инженерная доска', text: 'Эластичный однокомпонентный состав', productId: 'ms-pro', tag: 'MS-PRO' },
  { title: 'SPC, LVT и кварцвинил', text: 'Для модульных и гибких покрытий', productId: 'ms-spc', tag: 'MS-SPC' },
  { title: 'Двухкомпонентная система', text: 'Для разных видов деревянного покрытия', productId: 'pu-2k', tag: 'PU-2K' },
  { title: 'Подготовка основания', text: 'Укрепление и улучшение адгезии', productId: 'primer-pu', tag: 'PRIMER PU ECO' },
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
    answer: 'Выберите продукт в каталоге и подготовьте запрос через форму. Она сформирует письмо на info@parket-pro.com, которое вы отправите из своей почтовой программы. Для срочного подбора позвоните +7 499 648-87-77.',
  },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>('Все')
  const [detailProduct, setDetailProduct] = useState<Product | null>(null)
  const [activeImage, setActiveImage] = useState(0)
  const [form, setForm] = useState({ name: '', phone: '', product: '', message: '' })
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')

  useEffect(() => {
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeMenu)
    return () => window.removeEventListener('keydown', closeMenu)
  }, [])

  const visibleProducts = filter === 'Все' ? products : products.filter(product => product.category === filter)
  const mailto = `mailto:info@parket-pro.com?subject=${encodeURIComponent(`Запрос FESTACOL — ${form.product || 'подбор продукта'}`)}&body=${encodeURIComponent(`Имя: ${form.name}\nТелефон: ${form.phone}\nПродукт: ${form.product}\nЗадача: ${form.message || 'Не указана'}`)}`

  const openProduct = (product: Product) => {
    setActiveImage(0)
    setDetailProduct(product)
  }

  const openRecommendation = (id: string) => {
    const product = products.find(item => item.id === id)
    if (product) openProduct(product)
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
            <img src="./images/logo-light.png" alt="FESTACOL" width="500" height="108" />
          </a>
          <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
            {navItems.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
            <a className="mobile-phone" href="tel:+74996488777">+7 499 648-87-77</a>
          </nav>
          <a className="header-cta" href="#selection">Подобрать состав<ArrowUpRight size={18} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-backdrop" src="./images/interior.webp" alt="" width="1918" height="1280" fetchPriority="high" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-scene" aria-label="Продукты FESTACOL">
            <div className="hero-halo" aria-hidden="true" />
            <img className="hero-product hero-product--primer" src="./images/primer-pu-cut.webp" alt="Грунт FESTACOL Primer PU Eco" width="1047" height="1215" />
            <img className="hero-product hero-product--pu" src="./images/pu-2k-cut.webp" alt="Двухкомпонентный клей FESTACOL PU-2K" width="1362" height="1027" />
            <img className="hero-product hero-product--main" src="./images/ms-pro-cut.webp" alt="Клей FESTACOL MS-PRO" width="1274" height="1126" fetchPriority="high" />
            <span className="hero-product-note">MS-PRO <i /> 7 КГ</span>
          </div>
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span />Профессиональные клеевые системы</p>
              <h1 id="hero-title">Уверенность<br />в каждом<br /><em>слое.</em></h1>
              <p className="hero-lead">Клеи, грунт и очиститель для паркета, инженерной доски, SPC и LVT. Точная технология для результата, которому можно доверять.</p>
              <div className="hero-actions">
                <a className="button button--yellow" href="#catalog">Выбрать продукт<ArrowRight size={19} /></a>
                <a className="hero-consultation" href="#selection">Помочь с выбором<ArrowUpRight size={18} /></a>
              </div>
            </div>
            <div className="hero-bottom">
              <div><strong>05</strong><span>продуктов<br />в одной системе</span></div>
              <div><strong>MS + PU</strong><span>технологии<br />для разных задач</span></div>
              <a href="tel:+74996488777"><strong>+7 499 648-87-77</strong><span>подбор и приобретение<br />в PARKETPRO</span></a>
              <a className="hero-scroll" href="#about" aria-label="Листать к философии бренда"><ArrowDown /></a>
            </div>
          </div>
        </section>

        <section className="manifesto" id="about" aria-labelledby="about-title">
          <div className="section-shell">
            <p className="section-label">Философия FESTACOL</p>
            <h2 id="about-title">Пол запоминается покрытием.<br /><span>Мастерство — тем, что под ним.</span></h2>
            <div className="manifesto-grid">
              <p className="manifesto-lead">Надёжный пол — не случайность, а последовательность точных решений.</p>
              <div className="manifesto-copy">
                <p>FESTACOL объединяет продукты для каждого этапа — от подготовки основания до удаления следов клея. Одна система помогает сохранить качество на всём пути от черновой работы до финиша.</p>
                <a className="text-link" href="#technology">Посмотреть технологию<ArrowDown size={18} /></a>
              </div>
            </div>
            <ul className="principles">
              <li><ShieldCheck /><strong>Результат</strong><span>Прочное эластичное сцепление без лишних компромиссов</span></li>
              <li><Check /><strong>Совместимость</strong><span>Решения для деревянных и модульных покрытий</span></li>
              <li><Package /><strong>Прозрачность</strong><span>Расход, фасовка и порядок работы — до начала монтажа</span></li>
            </ul>
          </div>
        </section>

        <section className="catalog section-shell" id="catalog" aria-labelledby="catalog-title">
          <div className="catalog-top">
            <div>
              <p className="section-label">Продукция</p>
              <h2 id="catalog-title">Пять продуктов.<br />Один результат.</h2>
            </div>
            <p>От подготовки основания до очистки после монтажа. Откройте продукт, чтобы увидеть второй ракурс и технические данные.</p>
          </div>
          <div className="catalog-toolbar">
            <div className="filters" role="group" aria-label="Фильтр продукции">
              {filters.map(item => (
                <button key={item.name} type="button" aria-pressed={filter === item.name} onClick={() => setFilter(item.name)}>{item.name}<span>{item.count}</span></button>
              ))}
            </div>
            <span className="catalog-caption">Каталог · 2026</span>
          </div>
          <div className="product-list">
            {visibleProducts.map(product => (
              <article className="product-line" key={product.id}>
                <span className="product-number" aria-hidden="true">{String(products.indexOf(product) + 1).padStart(2, '0')}</span>
                <button className="product-image" type="button" onClick={() => openProduct(product)} aria-label={`Подробнее о ${product.name}`}>
                  <img src={product.images[0].src} alt={product.images[0].alt} width="1400" height="1400" loading="lazy" />
                </button>
                <div className="product-body">
                  <p className="product-kind">{product.category} <span>/</span> {product.pack}</p>
                  <button className="product-title-button" type="button" onClick={() => openProduct(product)}><h3>{product.name}</h3></button>
                  <p className="product-short">{product.short}</p>
                </div>
                <div className="product-meta">
                  <span>Стоимость</span>
                  <strong>{formatPrice(product.price)}</strong>
                </div>
                <div className="product-actions">
                  <button type="button" className="product-more" onClick={() => openProduct(product)}>Характеристики<ArrowRight size={18} /></button>
                  <button type="button" className="request-icon" aria-label={`Запросить ${product.name}`} onClick={() => requestProduct(product)}><ArrowUpRight /></button>
                </div>
              </article>
            ))}
          </div>
          <p className="price-note">Цены и характеристики перенесены с действующего сайта FESTACOL. Актуальность, наличие и совместимость подтвердите у PARKETPRO перед заказом и применением.</p>
        </section>

        <section className="selection" id="selection" aria-labelledby="selection-title">
          <div className="section-shell selection-inner">
            <div className="selection-intro">
              <p className="section-label section-label--dark">Подбор по задаче</p>
              <h2 id="selection-title">Какой пол<br />вы планируете?</h2>
              <p>Выберите покрытие — откроем подходящий продукт, характеристики и порядок применения.</p>
              <a href="#contacts" className="text-link">Нужна консультация<ArrowUpRight /></a>
            </div>
            <div className="recommendations">
              {recommendations.map(item => (
                <button key={item.productId} type="button" onClick={() => openRecommendation(item.productId)}>
                  <span className="recommendation-tag">{item.tag}</span>
                  <strong>{item.title}</strong>
                  <span className="recommendation-text">{item.text}</span>
                  <span className="recommendation-arrow"><ArrowUpRight /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="technology" id="technology" aria-labelledby="technology-title">
          <div className="section-shell">
            <div className="technology-heading">
              <p className="section-label">Технология монтажа</p>
              <h2 id="technology-title">Один цикл.<br />Три точных шага.</h2>
              <p>Продукты работают как единая система. Соблюдение последовательности помогает получить предсказуемый результат.</p>
            </div>
            <div className="technology-visual">
              <span className="technology-word" aria-hidden="true">FESTACOL</span>
              <img src="./images/range.webp" alt="Линейка продукции FESTACOL: очиститель, грунт и клеи" width="1000" height="383" loading="lazy" />
              <span className="technology-sequence">Грунт <i /> Клей <i /> Очистка</span>
            </div>
            <div className="steps">
              <article><span>Подготовить</span><p>Очистить и оценить основание, проверить влажность и выполнить грунтование по инструкции.</p></article>
              <article><span>Нанести</span><p>Выбрать шпатель и рассчитать участок с учётом открытого времени конкретного состава.</p></article>
              <article><span>Выдержать</span><p>Прижать покрытие, проверить смачивание и соблюсти время отверждения до нагрузки.</p></article>
            </div>
          </div>
        </section>

        <div className="closing">
          <section className="faq section-shell" aria-labelledby="faq-title">
            <div className="faq-intro">
              <p className="section-label section-label--light">Перед началом работ</p>
              <h2 id="faq-title">Коротко<br />о важном.</h2>
              <p>Специалист поможет выбрать систему под конкретное покрытие и основание.</p>
              <a className="text-link text-link--light" href="tel:+74996488777">+7 499 648-87-77<ArrowUpRight /></a>
            </div>
            <div className="faq-list">
              {faq.map(item => <details key={item.question}><summary>{item.question}<Plus /></summary><p>{item.answer}</p></details>)}
            </div>
          </section>

          <section className="contacts" id="contacts" aria-labelledby="contacts-title">
            <div className="section-shell contacts-inner">
              <div className="contacts-copy">
                <p className="section-label section-label--light">PARKETPRO · Москва</p>
                <h2 id="contacts-title">Обсудим<br />ваш проект?</h2>
                <p>Опишите покрытие и основание. Форма подготовит письмо — вы проверите его перед отправкой через свою почтовую программу.</p>
                <div className="contact-links">
                  <a href="tel:+74996488777"><Phone /><span><small>Позвонить</small>+7 499 648-87-77</span></a>
                  <a href="mailto:info@parket-pro.com"><Mail /><span><small>Написать</small>info@parket-pro.com</span></a>
                  <div><MapPin /><span><small>Город</small>Москва</span></div>
                  <div><Clock3 /><span><small>Режим работы</small>пн–пт 09:30–19:00<br />сб–вс 09:30–17:00</span></div>
                </div>
              </div>
              <form className="request-form" onSubmit={handleSubmit} noValidate>
                <label>Ваше имя<input value={form.name} onChange={event => updateForm('name', event.target.value)} placeholder="Как к вам обращаться" autoComplete="name" required /></label>
                <label>Телефон<input type="tel" value={form.phone} onChange={event => updateForm('phone', event.target.value)} placeholder="+7 999 000-00-00" autoComplete="tel" required /></label>
                <label>Продукт<span className="select-wrap"><select value={form.product} onChange={event => updateForm('product', event.target.value)} required><option value="" disabled>Выберите продукт</option><option value="Нужна консультация">Нужна консультация</option>{products.map(product => <option key={product.id} value={product.name}>{product.name}</option>)}</select><ArrowRight /></span></label>
                <label>Задача<textarea rows={3} value={form.message} onChange={event => updateForm('message', event.target.value)} placeholder="Покрытие, площадь, основание" /></label>
                {formStatus === 'error' && <p className="form-message form-message--error" role="alert">Укажите имя, телефон не короче 10 цифр и выберите продукт.</p>}
                {formStatus === 'ready' && <div className="form-message form-message--success" role="status"><CheckCircle2 /><p><strong>Запрос подготовлен.</strong><br />Откройте письмо и отправьте его через свою почту.</p><a className="button button--yellow" href={mailto}>Открыть письмо<Mail size={18} /></a></div>}
                <button className="button button--yellow form-submit" type="submit">Подготовить запрос<ArrowRight /></button>
                <small className="form-hint">Данные никуда не отправляются автоматически.</small>
              </form>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="footer-brand" href="#main" aria-label="FESTACOL — наверх"><img src="./images/logo-light.png" alt="" width="500" height="108" /><small>Professional flooring systems</small></a>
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
