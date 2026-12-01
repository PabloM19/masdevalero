import { ClipboardList, LayoutGrid, LogIn, LogOut, ShoppingBasket, UserRound } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Arrow, LanguagePicker } from './controls'
import { portalCopy } from './content/portal'
import type { Language } from './content/types'
import { media, nurseryPhotos, responsivePhoto } from './media'
import type { SiteLinks } from './navigation'
import { PortalStock } from './PortalStock'
import { PortalBasket, PortalOrders } from './PortalOrders'
import { basketTotal, demoGarden, inventoryItems, readPortalStore, remainingStock, storageKey, unitsIn, type Basket, type Delivery, type Garden, type Order, type PortalStore } from './portalModel'

type View = 'catalogue' | 'basket' | 'orders'
const emptyBasket: Basket = {}

function viewFromHash(): View {
  if (location.hash === '#cesta') return 'basket'
  if (location.hash === '#pedidos') return 'orders'
  return 'catalogue'
}

const navigationIcons = { catalogue: LayoutGrid, basket: ShoppingBasket, orders: ClipboardList }
const anchors = { catalogue: '#disponibilidad', basket: '#cesta', orders: '#pedidos' }

export function Portal({ language, changeLanguage, links }: {
  language: Language; changeLanguage: (language: Language) => void; links: SiteLinks
}) {
  const [store, setStore] = useState(readPortalStore)
  const [view, setView] = useState(viewFromHash)
  const [message, setMessage] = useState('')
  const [confirmed, setConfirmed] = useState('')
  const headingFocus = useRef(false)
  const text = portalCopy[language]
  const formatter = new Intl.NumberFormat(language === 'en' ? 'en-GB' : language, { style: 'currency', currency: 'EUR' })
  const money = (price: number) => formatter.format(price / 100)
  const basket = store.garden ? store.carts[store.garden] ?? emptyBasket : emptyBasket

  useEffect(() => {
    const sync = (event: StorageEvent) => { if (!event.key || event.key === storageKey) setStore(readPortalStore()) }
    const route = () => setView(viewFromHash())
    window.addEventListener('storage', sync)
    window.addEventListener('hashchange', route)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('hashchange', route)
    }
  }, [])

  useEffect(() => {
    if (!headingFocus.current) return
    headingFocus.current = false
    const heading = document.querySelector<HTMLElement>('.portal-main h1')
    heading?.setAttribute('tabindex', '-1')
    heading?.focus({ preventScroll: true })
  }, [store.garden, view])

  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(''), 6500)
    return () => window.clearTimeout(timer)
  }, [message])

  function save(next: PortalStore) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setStore(next)
      return true
    } catch {
      setMessage(text.storageError)
      return false
    }
  }

  function goTo(next: View) {
    if (view === next) return
    headingFocus.current = true
    if (location.hash !== anchors[next]) history.pushState(null, '', anchors[next])
    setView(next)
    window.scrollTo(0, 0)
  }

  function setGarden(garden: Garden | null) {
    setMessage('')
    setConfirmed('')
    const saved = save({ ...readPortalStore(), garden })
    if (!saved) return
    headingFocus.current = true
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
    setView('catalogue')
    window.scrollTo(0, 0)
  }

  function edit(code: string, quantity: number, add = false) {
    const latest = readPortalStore()
    const garden = latest.garden
    if (!garden || garden !== store.garden) return
    const lines = { ...latest.carts[garden] }
    const previous = lines[code] ?? 0
    const next = add ? previous + quantity : quantity
    if (!Number.isSafeInteger(next) || next < 0 || !inventoryItems.has(code)) return
    if (next > remainingStock(latest, code) && next >= previous) {
      setStore(latest)
      setMessage(text.notEnough)
      return
    }
    if (next) lines[code] = next
    else delete lines[code]
    if (save({ ...latest, carts: { ...latest.carts, [garden]: lines } }) && add) setMessage(text.added)
  }

  function checkout(delivery: Delivery, destination: string) {
    const latest = readPortalStore()
    const garden = latest.garden
    if (!garden || garden !== store.garden) return
    const lines = latest.carts[garden] ?? emptyBasket
    const entries = Object.entries(lines)
    if (!entries.length || entries.some(([code, units]) => units < 1 || units > remainingStock(latest, code))) {
      setStore(latest)
      setMessage(text.notEnough)
      return
    }
    const order: Order = {
      id: 'MV-' + String(latest.orders.length + 1).padStart(4, '0'),
      garden, date: new Date().toISOString(), lines, delivery,
      destination: delivery === 'delivery' ? destination : '', total: basketTotal(lines),
    }
    if (save({ ...latest, carts: { ...latest.carts, [garden]: {} }, orders: [order, ...latest.orders] })) {
      setConfirmed(order.id)
      setMessage(text.saved)
      goTo('orders')
    }
  }

  function addBatch(batch: Basket, source: 'csv' | 'order', skipped = false) {
    const latest = readPortalStore()
    const garden = latest.garden
    if (!garden || garden !== store.garden) return
    const lines = { ...latest.carts[garden] }
    let added = 0
    for (const [code, requested] of Object.entries(batch)) {
      const current = lines[code] ?? 0
      const amount = Math.max(0, Math.min(requested, remainingStock(latest, code) - current))
      skipped ||= amount < requested
      if (amount > 0) lines[code] = current + amount
      added += amount
    }
    if (!added) {
      setMessage(text.nothingAdded)
      return
    }
    if (save({ ...latest, carts: { ...latest.carts, [garden]: lines } })) {
      setMessage(skipped ? (source === 'csv' ? text.csvSkipped : text.partial) : source === 'csv' ? text.added : text.reordered)
      goTo('basket')
    }
  }

  async function importFile(file: File) {
    try {
      if (file.size > 200_000) throw new Error('CSV too large')
      const contents = await file.text()
      const batch: Basket = {}
      let skipped = false
      for (const [index, raw] of contents.trim().split(/\r?\n/).entries()) {
        const [code, quantity, extra] = raw.split(/[;,]/).map(field => field.trim().replace(/^"|"$/g, ''))
        const sku = code.toUpperCase()
        if (index === 0 && !/^MV-/i.test(sku) && !Number(quantity)) continue
        const units = Number(quantity)
        if (extra !== undefined || !inventoryItems.has(sku) || !Number.isSafeInteger(units) || units < 1) {
          skipped = true
          continue
        }
        batch[sku] = (batch[sku] ?? 0) + units
      }
      if (!Object.keys(batch).length) setMessage(text.csvInvalid)
      else addBatch(batch, 'csv', skipped)
    } catch {
      setMessage(text.csvInvalid)
    }
  }

  return (
    <div className="portal">
      <a className="skip-link" href="#portal-content">{language === 'es' ? 'Saltar al contenido' : language === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
      <header className="portal-top">
        <div className="shell portal-top-inner">
          <a href={links.home} className="portal-brand"><img src={media('logo-blanco-original.png')} alt={text.brand} width={175} height={52} /></a>
          <div className="portal-top-actions">
            <LanguagePicker label={language === 'es' ? 'Idioma' : language === 'fr' ? 'Langue' : 'Language'} language={language} onChange={changeLanguage} />
            <a href={links.home}>{text.publicSite}<Arrow direction="right" /></a>
          </div>
        </div>
      </header>
      {store.garden && (
        <div className="portal-navigation">
          <div className="shell portal-navigation-inner">
            <nav aria-label={text.trade}>
              {(['catalogue', 'basket', 'orders'] as const).map(item => {
                const Icon = navigationIcons[item]
                return (
                  <a key={item} href={anchors[item]} aria-current={view === item ? 'page' : undefined}
                    onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); goTo(item) }}>
                    <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    {text[item]}{item === 'basket' && <span className="portal-basket-count">{unitsIn(basket)}</span>}
                  </a>
                )
              })}
            </nav>
            <div className="portal-account">
              <span><UserRound size={16} strokeWidth={1.75} aria-hidden="true" />{text.account}</span>
              <button className="portal-link" type="button" onClick={() => setGarden(null)}>
                <LogOut size={16} strokeWidth={1.75} aria-hidden="true" />{text.signOut}
              </button>
            </div>
          </div>
        </div>
      )}
      <main className="shell portal-main" id="portal-content" tabIndex={-1}>
        {!store.garden ? (
          <section className="portal-login">
            <div className="portal-login-copy">
              <p className="portal-kicker">{text.trade}</p>
              <h1>{text.title}</h1>
              <p>{text.intro}</p>
              <form className="portal-login-form" aria-labelledby="portal-sign-in" autoComplete="off" onSubmit={event => {
                event.preventDefault()
                setGarden(demoGarden)
              }}>
                <h2 id="portal-sign-in">{text.signIn}</h2>
                <label>{text.username}<input type="text" autoComplete="off" /></label>
                <label>{text.password}<input type="password" autoComplete="new-password" /></label>
                <button className="button button-primary" type="submit">{text.enter}<LogIn size={19} strokeWidth={1.75} aria-hidden="true" /></button>
                <p>{text.loginHelp}</p>
              </form>
            </div>
            <img {...responsivePhoto(nurseryPhotos.preparacion, '(max-width: 48rem) 90vw, 48vw', '')} fetchPriority="high" />
          </section>
        ) : (
          <>
            <p className="portal-demo">{text.demo}</p>
            {view === 'catalogue' && <PortalStock language={language} text={text} money={money}
              available={code => remainingStock(store, code)} basket={basket} add={(code, quantity) => edit(code, quantity, true)} />}
            {view === 'basket' && <PortalBasket basket={basket} text={text} money={money} available={code => remainingStock(store, code)}
              update={edit} checkout={checkout} goToStock={() => goTo('catalogue')} />}
            {view === 'orders' && <PortalOrders orders={store.orders.filter(order => order.garden === store.garden)} text={text} money={money}
              language={language} repeat={order => addBatch(order.lines, 'order')} importFile={importFile} confirmed={confirmed} />}
          </>
        )}
      </main>
      <div className={message ? 'portal-notice is-visible' : 'portal-notice'} role="status">{message}</div>
    </div>
  )
}
