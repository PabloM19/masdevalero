import { LockKeyhole } from 'lucide-react'
import { portalCopy } from './content/portal'
import { Fragment, Suspense, lazy, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { en } from './content/en'
import { es } from './content/es'
import { fr } from './content/fr'
import { languages, type Copy, type Language } from './content/types'
import { InquirySection, useInquiry } from './Inquiry'
import type { InquiryEntry } from './inquiryModel'
import { families, familyPhotos, media, nurseryPhoto, responsivePhoto, type Family } from './media'
import { Arrow, LanguagePicker } from './controls'
import { initialInquiryEntry, isOlivesPage, isCataloguePage, isPortalPage, isInteriorPage, siteLinks, type SiteLinks } from './navigation'
import { CataloguePage, FeaturedPlants } from './CatalogueViews'
import { catalogueCopy } from './content/catalogue'
import { products } from './catalogue'
import { OlivesPage } from './OlivesPage'
import { FloatingTools } from './FloatingTools'
import { NurserySequence } from './NurserySequence'
import { useScrollReveals } from './motion'

const translations = { es, en, fr }
const Portal = lazy(() => import('./Portal').then(module => ({ default: module.Portal })))
type InquiryLink = (entry: InquiryEntry) => (event: MouseEvent<HTMLAnchorElement>) => void

type LanguageControls = {
  language: Language
  changeLanguage: (language: Language) => void
}

function PortalLink({ href, label, mobile = false }: { href: string; label: string; mobile?: boolean }) {
  return (
    <a className={mobile ? 'header-portal header-portal-mobile' : 'header-portal header-portal-desktop'} href={href} aria-label={label}>
      <LockKeyhole size={15} strokeWidth={1.8} aria-hidden="true" /><span>{label}</span>
    </a>
  )
}

function Header({ copy, links, language, changeLanguage }: LanguageControls & { copy: Copy; links: SiteLinks }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setMenuOpen(false)

  function dismissMenu(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu()
      menuButton.current?.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={dismissMenu}>
      <div className="shell header-inner">
        <a className="wordmark" href={links.home} onClick={closeMenu}>
          <img src={media('logo-blanco-original.png')} alt={`Viveros Mas de Valero · ${copy.nav.home}`} width={1095} height={328} />
        </a>
        <PortalLink href={links.portal} label={portalCopy[language].title} mobile />
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-controls="navegacion"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {copy.nav.menu} <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} id="navegacion" aria-label={copy.nav.main}>
          <a href={links.specialties} onClick={closeMenu}>{copy.nav.specialties}</a>
          <a href={links.nursery} onClick={closeMenu}>{copy.nav.nursery}</a>
          <a href={links.catalogue} onClick={closeMenu} aria-current={isCataloguePage ? 'page' : undefined}>{copy.nav.catalogue}</a>
          <a className="mobile-contact" href={links.contact} onClick={closeMenu}>{copy.nav.contact}<Arrow /></a>
          <div className="mobile-languages">
            <LanguagePicker label={copy.nav.language} language={language} onChange={changeLanguage} />
          </div>
        </nav>
        <div className="header-actions">
          <LanguagePicker label={copy.nav.language} language={language} onChange={changeLanguage} />
          <a className="header-contact button" href={links.contact}>{copy.nav.contact}<Arrow /></a>
          <PortalLink href={links.portal} label={portalCopy[language].title} />
        </div>
      </div>
    </header>
  )
}

function ImmersiveHero({ copy }: { copy: Copy['hero'] }) {
  return (
    <section className="hero hero-a" aria-labelledby="titular">
      <picture className="hero-a-picture">
        <source media="(max-width: 45rem)" srcSet={media('vivero-movil.webp')} width={800} height={830} />
        <img {...responsivePhoto(nurseryPhoto, '100vw', copy.alt)} fetchPriority="high" />
      </picture>
      <div className="shell hero-a-content">
        <p className="location">{copy.location} <span aria-hidden="true">/</span> {copy.place}</p>
        <h1 id="titular">
          {copy.title.map((line, index) => (
            <Fragment key={line}>{index > 0 && ' '}<span>{line}</span></Fragment>
          ))}
        </h1>
        <div className="hero-actions">
          <a className="button button-primary" href="#consulta">{copy.action}<Arrow /></a>
          <a className="button hero-secondary" href="#especialidades">
            {copy.explore}<Arrow direction="down" />
          </a>
        </div>
      </div>
      <p className="shell hero-a-audience">{copy.audience}</p>
    </section>
  )
}

const specialtyProducts = {
  olivos: 'olea-europaea',
  palmeras: 'trachycarpus-fortunei',
  yuccas: 'yucca-rostrata',
} as const

function Specialties({ copy, links, family, setFamily }: {
  copy: Copy['specialties']; links: SiteLinks; family: Family; setFamily: (family: Family) => void
}) {
  const specialty = copy.items[family]
  const catalogueUrl = family === 'otras'
    ? links.catalogueFor(['arbustos', 'arboles', 'frutales'])
    : links.product(specialtyProducts[family])

  return (
    <section className="specialties" id="especialidades" tabIndex={-1} aria-labelledby="titulo-especialidades">
      <div className="shell specialties-grid">
        <h2 id="titulo-especialidades" data-reveal>{copy.title}</h2>
        <div className="family-selector" role="group" aria-label={copy.group} data-reveal>
          {families.map((item) => (
            <button
              type="button"
              className="family-option"
              key={item}
              aria-pressed={item === family}
              onClick={() => setFamily(item)}
            >
              {copy.items[item].name} <span className="family-indicator" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className={`family-photo family-photo--${family}`} data-reveal>
          <img
            key={family}
            {...responsivePhoto(familyPhotos[family], '(max-width: 45rem) 89vw, 53vw', specialty.alt)}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="family-copy" data-reveal>
          <div className="family-description" aria-live="polite">
            <div className="family-description-content" key={family}>
              <h3>{specialty.name}</h3>
              <p>{specialty.description}</p>
            </div>
          </div>
          <div className="family-actions">
            {family === 'olivos' && <a className="button family-details" href={links.olives}>{copy.seeOlives}<Arrow direction="right" /></a>}
            <a className="text-link" href={catalogueUrl}>
              {specialty.action}<Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Nursery({ copy, label, inquiryLink }: { copy: Copy['nursery']; label: string; inquiryLink: InquiryLink }) {
  return (
    <section className="nursery" id="vivero" tabIndex={-1} aria-labelledby="titulo-vivero">
      <div className="shell">
        <div className="section-heading" data-reveal>
          <div>
            <p className="section-label">{label}</p>
            <h2 id="titulo-vivero">{copy.title}</h2>
          </div>
          <div className="section-heading-copy">
            <p>{copy.description}</p>
            <a className="text-link" href="#consulta" onClick={inquiryLink({ reason: 'visit' })}>
              {copy.action}<Arrow />
            </a>
          </div>
        </div>
        <NurserySequence scenes={copy.scenes} />
      </div>
    </section>
  )
}

function Footer({ copy, links }: { copy: Copy; links: SiteLinks }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        {isOlivesPage && (
          <div className="footer-cta" data-reveal>
            <h2>{copy.olives.closingTitle}</h2>
            <a className="button button-primary" href={links.oliveAvailability}>{copy.olives.action}<Arrow /></a>
          </div>
        )}
        <div className="footer-main" data-reveal>
          <div className="footer-brand">
            <a className="wordmark" href={links.home}>
              <img src={media('logo-color-original.png')} alt={`Viveros Mas de Valero · ${copy.nav.home}`} width={199} height={60} loading="lazy" />
            </a>
            <address>Partida Mas de Valero s/n<br />12400 Segorbe, Castellón · {copy.footer.country}</address>
          </div>
          <div className="footer-contact">
            <p>{copy.nav.contact}</p>
            <span>info@viverosvalero.com</span>
            <a className="text-link" href={links.contact}>{copy.hero.action}<Arrow /></a>
          </div>
          <nav className="footer-explore" aria-label={copy.footer.explore}>
            <p>{copy.footer.explore}</p>
            <ul>
              <li><a href={links.catalogue} aria-current={isCataloguePage ? 'page' : undefined}>{copy.nav.catalogue}</a></li>
              <li><a href={links.olives} aria-current={isOlivesPage ? 'page' : undefined}>{copy.specialties.items.olivos.name}</a></li>
              <li><a href={links.specialties}>{copy.nav.specialties}</a></li>
              <li><a href={links.nursery}>{copy.nav.nursery}</a></li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{copy.footer.status}</p>
        </div>
      </div>
    </footer>
  )
}

function initialLanguage(): Language {
  const query = new URLSearchParams(window.location.search).get('lang')
  return languages.find((language) => language === query) ?? 'es'
}

export function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const copy = translations[language]
  const links = siteLinks(language)
  const inquiry = useInquiry(initialInquiryEntry(families))
  const [family, setFamily] = useState<Family>(() => {
    const name = new URLSearchParams(window.location.search).get('especialidad')
    return families.find((item) => item === name) ?? 'olivos'
  })
  useScrollReveals()

  function changeLanguage(next: Language) {
    const url = new URL(window.location.href)
    url.searchParams.delete('concepto')
    if (next === 'es') url.searchParams.delete('lang')
    else url.searchParams.set('lang', next)
    window.history.replaceState(null, '', url)
    setLanguage(next)
  }

  useEffect(() => {
    document.documentElement.lang = language
    const plant = products.find(item => item.id === new URLSearchParams(window.location.search).get('especie'))
    document.title = isPortalPage ? `${portalCopy[language].title} | Mas de Valero` : isCataloguePage ? `${plant?.name ?? catalogueCopy[language].title} | Mas de Valero` : isOlivesPage ? copy.olives.metaTitle : copy.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', isCataloguePage ? catalogueCopy[language].intro : isOlivesPage ? copy.olives.description : copy.description)
  }, [language, copy])

  useEffect(() => {
    const restoreLanguage = () => setLanguage(initialLanguage())
    window.addEventListener('popstate', restoreLanguage)
    return () => window.removeEventListener('popstate', restoreLanguage)
  }, [])

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView()
  }, [])

  const inquiryLink: InquiryLink = (entry) => (event) => {
    if (!(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) inquiry.start(entry)
  }

  if (isPortalPage) return (
    <Suspense fallback={<main className="shell portal-main"><h1>{portalCopy[language].title}</h1></main>}>
      <Portal language={language} changeLanguage={changeLanguage} links={links} />
    </Suspense>
  )

  return (
    <div className={isInteriorPage ? 'site site-interior' : 'site'} id="inicio" tabIndex={-1}>
      <a className="skip-link" href="#contenido">{copy.nav.skip}</a>
      <Header copy={copy} links={links} language={language} changeLanguage={changeLanguage} />
      <main id="contenido" tabIndex={-1}>
        {isCataloguePage ? <CataloguePage links={links} language={language} /> : isOlivesPage ? <OlivesPage copy={copy} links={links} language={language} /> : (
          <>
            <ImmersiveHero copy={copy.hero} />
            <Specialties copy={copy.specialties} links={links} family={family} setFamily={setFamily} />
            <Nursery copy={copy.nursery} label={copy.nav.nursery} inquiryLink={inquiryLink} />
            <FeaturedPlants links={links} language={language} />
            <InquirySection copy={copy} flow={inquiry} language={language} changeLanguage={changeLanguage} />
          </>
        )}
      </main>
      <Footer copy={copy} links={links} />
      <FloatingTools copy={copy} language={language} links={links} startInquiry={inquiry.start} showSpecialty={setFamily} />
    </div>
  )
}
