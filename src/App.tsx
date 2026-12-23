import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Clock, ExternalLink, MapPin, Menu, Navigation, Phone, Star, X } from 'lucide-react'
import { BUSINESS, IMG, T, type Lang } from './content'

// Shared demo template. All business-specific text lives in content.ts,
// colours and fonts in index.css.

const SECTIONS = ['home', 'services', 'gallery', 'about', 'contact'] as const

function useLang() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const s = localStorage.getItem(BUSINESS.storageKey)
      return s === 'en' || s === 'sq' ? s : 'sq'
    } catch {
      return 'sq'
    }
  })
  useEffect(() => {
    try { localStorage.setItem(BUSINESS.storageKey, lang) } catch { /* storage unavailable */ }
    document.documentElement.lang = lang
    document.title = T[lang].meta.title
  }, [lang])
  return [lang, setLang] as const
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function LangSwitch({ lang, setLang, label }: { lang: Lang; setLang: (l: Lang) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex items-center text-xs tracking-[0.2em]">
      {(['sq', 'en'] as const).map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-2 text-fg/25" aria-hidden>/</span>}
          <button
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`uppercase transition-colors ${lang === l ? 'text-gold' : 'text-muted hover:text-fg'}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  )
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
      <span className="h-px w-10 bg-gold" aria-hidden />
      {children}
    </p>
  )
}

const btnPrimary = 'inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-90'
const btnGhost = 'inline-flex items-center justify-center gap-3 border border-fg/25 px-8 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-fg transition-colors hover:border-fg'
const h2 = 'display text-4xl leading-[1.05] sm:text-5xl xl:text-6xl'

export default function App() {
  const [lang, setLang] = useLang()
  const t = T[lang]
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [lb, setLb] = useState<number | null>(null)
  const lbClose = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  useReveal()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const n = IMG.gallery.length
  const openLb = (i: number) => { lastFocus.current = document.activeElement as HTMLElement; setLb(i) }
  const closeLb = useCallback(() => { setLb(null); lastFocus.current?.focus() }, [])

  useEffect(() => {
    if (lb === null && !menu) { document.body.style.overflow = ''; return }
    document.body.style.overflow = 'hidden'
    if (lb !== null) lbClose.current?.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { if (lb !== null) closeLb(); else setMenu(false) }
      if (lb !== null && e.key === 'ArrowRight') setLb((lb + 1) % n)
      if (lb !== null && e.key === 'ArrowLeft') setLb((lb - 1 + n) % n)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [lb, menu, n, closeLb])

  const navLinks = SECTIONS.map((s) => ({ id: s, label: t.nav[s] }))
  const ext = { target: '_blank', rel: 'noopener noreferrer' }
  const phone = BUSINESS.phoneHref

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
        {t.a11y.skip}
      </a>

      {/* ───────── NAV ───────── */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || menu ? 'border-b border-line bg-ink/95 backdrop-blur-md' : 'border-b border-transparent bg-transparent'}`}>
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10" aria-label={t.a11y.nav}>
          <a href="#home" aria-label={t.a11y.home} className="leading-none">
            <span className="wordmark block text-xl text-fg">{BUSINESS.wordmark}</span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.42em] text-gold">{BUSINESS.subtitle}</span>
          </a>

          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="text-[13px] tracking-wide text-muted transition-colors hover:text-fg">{l.label}</a>
            ))}
            <span className="h-4 w-px bg-line" aria-hidden />
            <LangSwitch lang={lang} setLang={setLang} label={t.a11y.lang} />
            <a href="#contact" className="border border-gold px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-ink">
              {t.nav.cta}
            </a>
          </div>

          <div className="flex items-center gap-5 lg:hidden">
            <LangSwitch lang={lang} setLang={setLang} label={t.a11y.lang} />
            <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? t.a11y.menuClose : t.a11y.menuOpen} className="p-1 text-fg">
              {menu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {menu && (
          <div id="mobile-menu" className="h-[calc(100dvh-5rem)] border-t border-line bg-ink px-6 py-10 lg:hidden">
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={() => setMenu(false)} className="display block border-b border-line py-5 text-2xl text-fg">{l.label}</a>
                </li>
              ))}
            </ul>
            <a href={phone ?? BUSINESS.mapsDirections} {...(phone ? {} : ext)} className={`${btnPrimary} mt-10 w-full`}>
              {phone ? <Phone size={16} aria-hidden /> : <Navigation size={16} aria-hidden />} {phone ? t.contact.call : t.contact.dir}
            </a>
          </div>
        )}
      </header>

      <main id="main">
        {/* ───────── HERO ───────── */}
        <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden">
          <img
            src={IMG.hero(1920)}
            srcSet={`${IMG.hero(800)} 800w, ${IMG.hero(1400)} 1400w, ${IMG.hero(2200)} 2200w`}
            sizes="100vw"
            alt={t.hero.imgAlt}
            fetchPriority="high"
            className="hero-img absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: IMG.heroPos }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" aria-hidden />

          <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-40 lg:px-10 lg:pb-32">
            <p className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.4em] text-gold">
              <MapPin size={13} aria-hidden /> {t.hero.loc}
            </p>
            <h1 className="display hero-title leading-[0.95]">
              <span className="block">{t.hero.title[0]}</span>
              <span className="block text-fg/85">{t.hero.title[1]}</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t.hero.sub}</p>
            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <a href="#contact" className={`group ${btnPrimary}`}>
                {t.hero.cta1} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
              <a href={`#${t.hero.cta2Target}`} className={btnGhost}>{t.hero.cta2}</a>
            </div>
          </div>

          <a href="#about" aria-label={t.a11y.scroll} className="absolute bottom-8 right-6 hidden flex-col items-center gap-3 lg:right-10 lg:flex">
            <span className="relative h-14 w-px overflow-hidden bg-fg/15" aria-hidden>
              <span className="scrollcue absolute left-0 top-0 h-4 w-px bg-gold" />
            </span>
          </a>
        </section>

        {/* ───────── ABOUT ───────── */}
        <section id="about" className="bg-ink py-28 lg:py-40">
          <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
            <div className="reveal relative lg:col-span-6">
              <img src={IMG.about} alt={t.about.imgAlt} loading="lazy" decoding="async" width={1200} height={1400} className="aspect-[6/7] w-full object-cover" />
              <div className="absolute -bottom-6 -right-6 hidden h-40 w-40 border border-gold/40 lg:block" aria-hidden />
            </div>
            <div className="reveal lg:col-span-6">
              <Kicker>{t.about.kicker}</Kicker>
              <h2 className={h2}>{t.about.title}</h2>
              <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted">
                {t.about.paras.map((p) => <p key={p}>{p}</p>)}
              </div>
              <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-8">
                {t.about.tags.map((tag) => (
                  <li key={tag} className="text-[12px] uppercase tracking-[0.25em] text-fg">{tag}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────── SERVICES / MENU ─────────
            PROPOSED content only. Owner must confirm before publication. */}
        <section id="services" className="border-y border-line bg-ink-2 py-28 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="reveal mb-16 grid gap-8 lg:mb-20 lg:grid-cols-2 lg:items-end">
              <div>
                <Kicker>{t.services.kicker}</Kicker>
                <h2 className={h2}>{t.services.title}</h2>
              </div>
              <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">{t.services.intro}</p>
            </div>

            <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
              {t.services.items.map((s, i) => (
                <article key={s.t} className="reveal group relative min-h-[480px] overflow-hidden bg-ink-2 lg:min-h-[560px]" style={{ transitionDelay: `${i * 80}ms` }}>
                  <img src={IMG.services[i]} alt={s.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-75" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" aria-hidden />
                  <div className="relative flex h-full min-h-[480px] flex-col justify-end p-8 lg:min-h-[560px]">
                    <span className="display mb-auto text-sm tracking-[0.2em] text-gold">0{i + 1}</span>
                    <h3 className="display text-2xl leading-tight">{s.t}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-muted">{s.d}</p>
                    <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-fg/80 transition-colors hover:text-gold">
                      {t.services.more} <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
                </article>
              ))}
            </div>
            {t.services.note && <p className="mt-8 text-xs leading-relaxed text-muted/80">* {t.services.note}</p>}
          </div>
        </section>

        {/* ───────── GALLERY ─────────
            Stock imagery. Replace with photos supplied/approved by the business. */}
        <section id="gallery" className="bg-ink py-28 lg:py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="reveal mb-16">
              <Kicker>{t.gallery.kicker}</Kicker>
              <h2 className={h2}>{t.gallery.title}</h2>
            </div>
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {IMG.gallery.map((g, i) => (
                <button key={g.thumb} onClick={() => openLb(i)} aria-label={`${t.a11y.openImg}: ${t.gallery.alts[i]}`} className="group relative mb-4 block w-full overflow-hidden break-inside-avoid">
                  <img src={g.thumb} alt="" loading="lazy" decoding="async" width={800} height={g.tall ? 1000 : 560} className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" aria-hidden />
                </button>
              ))}
            </div>
            <p className="mt-8 text-xs leading-relaxed text-muted/80">* {t.gallery.note}</p>
          </div>
        </section>

        {/* ───────── REVIEWS ─────────
            Rating snapshot from research. Re-check on Google before launch. */}
        <section aria-labelledby="reviews-h" className="border-y border-line bg-ink-2 py-24 lg:py-32">
          <div className="reveal mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
            <h2 id="reviews-h" className="text-[11px] font-medium uppercase tracking-[0.35em] text-gold">{t.reviews.kicker}</h2>
            <div className="mt-8 flex gap-1.5 text-gold" role="img" aria-label={t.a11y.stars}>
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={22} fill="currentColor" strokeWidth={0} />)}
            </div>
            <p className="display mt-6 text-7xl lg:text-8xl">
              {BUSINESS.rating}<span className="text-3xl text-muted lg:text-4xl"> / 5.0</span>
            </p>
            <p className="mt-4 text-lg text-fg">{BUSINESS.reviews} {t.reviews.label}</p>
            {t.reviews.themes.length > 0 && (
              <ul className="mt-10 flex max-w-2xl flex-wrap justify-center gap-3">
                {t.reviews.themes.map((th) => (
                  <li key={th} className="border border-line px-4 py-2 text-[12px] uppercase tracking-[0.15em] text-muted">{th}</li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-xs text-muted/80">{t.reviews.note}</p>
            <a href={BUSINESS.mapsReviews} {...ext} className="mt-10 inline-flex items-center gap-3 border border-fg/25 px-8 py-4 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors hover:border-gold hover:text-gold">
              {t.reviews.cta} <ArrowRight size={14} aria-hidden /><span className="sr-only"> {t.a11y.newTab}</span>
            </a>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="bg-ink py-28 lg:py-40">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-10">
            <div className="reveal">
              <Kicker>{t.contact.kicker}</Kicker>
              <h2 className={h2}>{t.contact.title}</h2>
              <p className="display mt-8 text-lg text-fg">{BUSINESS.name}</p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                {phone && (
                  <a href={phone} className={btnPrimary}><Phone size={16} aria-hidden /> {t.contact.call}</a>
                )}
                <a href={BUSINESS.mapsDirections} {...ext} className={phone ? btnGhost : btnPrimary}>
                  <Navigation size={16} aria-hidden /> {t.contact.dir}<span className="sr-only"> {t.a11y.newTab}</span>
                </a>
                {BUSINESS.social && (
                  <a href={BUSINESS.social.href} {...ext} className={btnGhost}>
                    <ExternalLink size={16} aria-hidden /> {BUSINESS.social.label}<span className="sr-only"> {t.a11y.newTab}</span>
                  </a>
                )}
              </div>
            </div>

            <dl className="reveal divide-y divide-line border-y border-line">
              <div className="grid gap-2 py-8 sm:grid-cols-[160px_1fr]">
                <dt className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-muted"><MapPin size={14} className="text-gold" aria-hidden />{t.contact.addr}</dt>
                <dd className="text-lg">{BUSINESS.address}</dd>
              </div>
              {phone && (
                <div className="grid gap-2 py-8 sm:grid-cols-[160px_1fr]">
                  <dt className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-muted"><Phone size={14} className="text-gold" aria-hidden />{t.contact.phone}</dt>
                  <dd><a href={phone} className="text-lg transition-colors hover:text-gold">{BUSINESS.phoneDisplay}</a></dd>
                </div>
              )}
              <div className="grid gap-2 py-8 sm:grid-cols-[160px_1fr]">
                <dt className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-muted"><Clock size={14} className="text-gold" aria-hidden />{t.contact.hours}</dt>
                <dd className="space-y-2">
                  {t.contact.hoursRows.map(([d, h]) => (
                    <p key={d} className="flex justify-between gap-6 text-lg"><span>{d}</span><span className="tabular-nums text-fg/90">{h}</span></p>
                  ))}
                  {t.contact.hoursNote && <p className="pt-2 text-sm text-muted">{t.contact.hoursNote}</p>}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer className="border-t border-line bg-ink-2">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="wordmark text-lg">{BUSINESS.wordmark} <span className="text-gold">{BUSINESS.subtitle}</span></p>
              <p className="mt-3 text-sm text-muted">Prishtinë, Kosovo</p>
              {phone && <a href={phone} className="mt-1 block text-sm text-muted transition-colors hover:text-gold">{BUSINESS.phoneDisplay}</a>}
            </div>
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {navLinks.map((l) => (
                <li key={l.id}><a href={`#${l.id}`} className="text-sm text-muted transition-colors hover:text-fg">{l.label}</a></li>
              ))}
            </ul>
            <LangSwitch lang={lang} setLang={setLang} label={t.a11y.lang} />
          </div>
          <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-xs text-muted/80 lg:flex-row lg:justify-between">
            <p>© {new Date().getFullYear()} {BUSINESS.name}. {t.footer.rights}</p>
            <p className="max-w-xl lg:text-right">{t.footer.demo}</p>
          </div>
        </div>
      </footer>

      {/* ───────── LIGHTBOX ───────── */}
      {lb !== null && (
        <div role="dialog" aria-modal="true" aria-label={t.gallery.alts[lb]} className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4 text-white backdrop-blur-sm" onClick={closeLb}>
          <img src={IMG.gallery[lb].full} alt={t.gallery.alts[lb]} className="max-h-[85vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button ref={lbClose} onClick={closeLb} aria-label={t.a11y.close} className="absolute right-4 top-4 p-3 transition-colors hover:text-gold"><X size={28} /></button>
          <button onClick={(e) => { e.stopPropagation(); setLb((lb - 1 + n) % n) }} aria-label={t.a11y.prev} className="absolute left-2 top-1/2 -translate-y-1/2 p-3 transition-colors hover:text-gold sm:left-6"><ChevronLeft size={36} /></button>
          <button onClick={(e) => { e.stopPropagation(); setLb((lb + 1) % n) }} aria-label={t.a11y.next} className="absolute right-2 top-1/2 -translate-y-1/2 p-3 transition-colors hover:text-gold sm:right-6"><ChevronRight size={36} /></button>
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-white/60 tabular-nums">{lb + 1} / {n}</p>
        </div>
      )}
    </>
  )
}
