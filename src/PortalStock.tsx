import { LayoutGrid, List, ShoppingBasket, Table2 } from 'lucide-react'
import { useState } from 'react'
import { catalogueCopy } from './content/catalogue'
import type { PortalCopy } from './content/portal'
import type { Language } from './content/types'
import { normalize } from './catalogue'
import { media } from './media'
import { categoryKeys, containerLabel, containerSizes, formatLabel, inventory, type InventoryGroup, type Basket } from './portalModel'

type StockProps = { text: PortalCopy; available: (code: string) => number; money: (price: number) => string }
const perPage = 9
const layouts = { grid: LayoutGrid, table: Table2, list: List }
type Layout = keyof typeof layouts
type RowDraft = { selected: string; quantity: string }
const emptyDraft: RowDraft = { selected: '', quantity: '1' }

export function StockThumbnail({ group, text }: { group: InventoryGroup; text: PortalCopy }) {
  return (
    <div className="portal-stock-photo">
      {group.photo
        ? <img src={media(group.photo)} alt="" loading="lazy" width={96} height={96} />
        : <span aria-label={text.noPhoto}>{group.name.slice(0, 1)}</span>}
    </div>
  )
}

function StockRow({ group, text, available, money, add, basket, layout, draft, setDraft }: StockProps & {
  group: InventoryGroup
  basket: Basket
  layout: Layout
  draft: RowDraft
  setDraft: (draft: RowDraft) => void
  add: (code: string, quantity: number) => void
}) {
  const { selected, quantity } = draft
  const format = group.formats.find(item => item.code === selected)
    ?? group.formats.find(item => available(item.code) > 0) ?? group.formats[0]
  const stock = available(format.code)
  const max = Math.max(0, stock - (basket[format.code] ?? 0))
  const amount = Number(quantity)
  const valid = max > 0 && Number.isSafeInteger(amount) && amount >= 1 && amount <= max

  const plant = (
    <div className="portal-plant">
      <StockThumbnail group={group} text={text} />
      <div>
        <h3>{group.name}</h3>
        <p>{group.formats.length} {text.options}</p>
      </div>
    </div>
  )
  const variant = (
    <div className="portal-variant">
      <label htmlFor={group.id}>{text.format}</label>
      <select id={group.id} value={format.code} aria-label={text.format + ' · ' + group.name}
        onChange={event => setDraft({ selected: event.target.value, quantity: '1' })}>
        {group.formats.map(item => (
          <option key={item.code} value={item.code}>
            {formatLabel(item)}{available(item.code) === 0 ? ' — ' + text.soldOut : ''}
          </option>
        ))}
      </select>
      <p>{text.code} {format.code}</p>
    </div>
  )
  const availability = (
    <p className={stock > 0 ? 'portal-available' : 'portal-unavailable'}>
      {stock > 0 ? `${stock} ${text.units} ${text.available}` : text.soldOut}
    </p>
  )
  const price = <p><strong>{money(format.price)}</strong> {text.unitPrice}</p>
  const purchase = (
    <form className="portal-stock-add" onSubmit={event => { event.preventDefault(); if (valid) add(format.code, amount) }}>
      <label htmlFor={group.id + '-quantity'}>{text.quantity}</label>
      <div>
        <input id={group.id + '-quantity'} type="number" inputMode="numeric" min="1" max={max} required
          value={quantity} onChange={event => setDraft({ selected, quantity: event.target.value })} disabled={max === 0}
          aria-label={text.quantity + ' · ' + group.name} />
        <button type="submit" className="button button-outline" disabled={!valid}>{text.add}<ShoppingBasket size={16} strokeWidth={1.75} aria-hidden="true" /></button>
      </div>
    </form>
  )

  if (layout === 'table') return (
    <tr>
      <th scope="row">{plant}</th>
      <td>{variant}</td>
      <td>{availability}</td>
      <td className="portal-table-price">{price}</td>
      <td>{purchase}</td>
    </tr>
  )

  return (
    <article className="portal-stock-row">
      {plant}
      {variant}
      <div className="portal-stock-meta">{availability}{price}</div>
      {purchase}
    </article>
  )
}

export function PortalStock({ language, text, available, money, add, basket }: StockProps & {
  language: Language; basket: Basket; add: (code: string, quantity: number) => void
}) {
  const [search, setSearch] = useState('')
  const [family, setFamily] = useState('')
  const [container, setContainer] = useState('')
  const [onlyStock, setOnlyStock] = useState(false)
  const [page, setPage] = useState(1)
  const [layout, setLayout] = useState<Layout>(() => {
    try {
      const value = localStorage.getItem('mas-de-valero:stock-layout')
      if (value === 'grid' || value === 'table') return value
    } catch { /* The list remains available without local storage. */ }
    return 'list'
  })
  const [drafts, setDrafts] = useState<Record<string, RowDraft>>({})
  function changeLayout(next: Layout) {
    setLayout(next)
    try { localStorage.setItem('mas-de-valero:stock-layout', next) } catch { /* The view still applies to this visit. */ }
  }
  const hasFilters = search || family || container || onlyStock
  const tokens = normalize(search.trim()).split(/\s+/).filter(Boolean)
  const groups = catalogueCopy[language].groups
  const results = inventory
    .filter(group => !family || group.category === family)
    .map(group => ({
      ...group,
      formats: group.formats.filter(format =>
        (!onlyStock || available(format.code) > 0) &&
        (!container || format.container === container) &&
        tokens.every(token => normalize([group.name, format.variety, format.code, containerLabel(format.container)].join(' ')).includes(token)),
      ),
    }))
    .filter(group => group.formats.length)
  const pages = Math.ceil(results.length / perPage)
  const currentPage = Math.min(page, Math.max(1, pages))

  const rows = results.slice((currentPage - 1) * perPage, currentPage * perPage).map(group => (
    <StockRow key={group.id} group={group} text={text} available={available} money={money} add={add} basket={basket}
      layout={layout} draft={drafts[group.id] ?? emptyDraft}
      setDraft={draft => setDrafts(current => ({ ...current, [group.id]: draft }))} />
  ))

  function changePage(next: number) {
    setPage(next)
    document.getElementById('portal-stock-top')?.scrollIntoView({ block: 'start' })
  }

  return (
    <section aria-labelledby="portal-stock-title">
      <div className="portal-inventory-title" id="portal-stock-top">
        <div>
          <p className="portal-kicker">{text.trade}</p>
          <h1 id="portal-stock-title">{text.inventoryTitle}</h1>
          <p>{text.intro}</p>
        </div>
        <img src={media('cultivo-768.webp')} alt="" width={768} height={576} />
      </div>
      <div className="portal-catalogue-tools">
        <div className="portal-results">
          <div className="portal-layout-switch" role="group" aria-label={text.layout}>
            {(Object.keys(layouts) as Layout[]).map(option => {
              const Icon = layouts[option]
              return (
                <button key={option} type="button" aria-label={text.layouts[option]} aria-pressed={layout === option}
                  onClick={() => changeLayout(option)}>
                  <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                  <span>{text.layouts[option]}</span>
                </button>
              )
            })}
          </div>
          <p aria-live="polite">{results.length} {text.results}</p>
        </div>
        <div className="portal-filters">
          <label className="portal-search">{text.search}
            <input type="search" value={search} placeholder={text.searchHint} onChange={event => { setSearch(event.target.value); setPage(1) }} />
          </label>
          <label>{text.family}
            <select value={family} onChange={event => { setFamily(event.target.value); setPage(1) }}>
              <option value="">{text.all}</option>
              {categoryKeys.map(key => <option key={key} value={key}>{key === 'trepadoras' ? text.climbers : groups[key]}</option>)}
            </select>
          </label>
          <label>{text.container}
            <select value={container} onChange={event => { setContainer(event.target.value); setPage(1) }}>
              <option value="">{text.all}</option>
              {containerSizes.map(size => <option key={size} value={size}>{containerLabel(size)}</option>)}
            </select>
          </label>
          <label className="portal-stock-only">
            <input type="checkbox" checked={onlyStock} onChange={event => { setOnlyStock(event.target.checked); setPage(1) }} />
            {text.inStock}
          </label>
        </div>
          {hasFilters && <button className="portal-link" type="button" onClick={() => {
            setSearch(''); setFamily(''); setContainer(''); setOnlyStock(false); setPage(1)
          }}>{text.clear}</button>}
      </div>
      {results.length === 0 ? <p className="portal-empty">{text.noMatches}</p> : layout === 'table' ? (
        <div className="portal-stock-table" role="region" aria-label={text.layouts.table} tabIndex={0}>
          <table aria-label={text.inventoryTitle}>
            <thead><tr>
              {[text.plant, text.format, text.stock, text.price, text.quantity].map(label => (
                <th scope="col" key={label}>{label}</th>
              ))}
            </tr></thead>
            <tbody>{rows}</tbody>
          </table>
        </div>
      ) : <div className={layout === 'grid' ? 'portal-stock-grid' : 'portal-stock-list'}>{rows}</div>}
      {pages > 1 && (
        <nav className="catalogue-pagination" aria-label={text.pages}>
          <button type="button" aria-label={text.prev} disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>←</button>
          <span className="portal-page-number">{currentPage} / {pages}</span>
          <button type="button" aria-label={text.next} disabled={currentPage === pages} onClick={() => changePage(currentPage + 1)}>→</button>
        </nav>
      )}
    </section>
  )
}
