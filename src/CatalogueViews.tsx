import { useEffect, useRef, useState } from 'react'
import { products, categories, normalize, type Product } from './catalogue'
import { catalogueCopy } from './content/catalogue'
import type { Language } from './content/types'
import type { SiteLinks } from './navigation'
import { media } from './media'
import { Arrow } from './controls'
import { CatalogueFilters, FilterIcon, filterKeys, type FilterGroup, type FilterKey } from './CatalogueFilters'

function ProductPhoto({ product, language, priority = false }: { product: Product; language: Language; priority?: boolean }) {
  return product.photo ? (
    <img src={media(product.photo.file)} width={product.photo.width} height={product.photo.height} alt={product.name} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
  ) : (
    <div className="plant-no-photo"><span aria-hidden="true">{product.name.slice(0, 1)}</span><p>{catalogueCopy[language].noPhoto}</p></div>
  )
}

function PlantCard({ product, href, language }: { product: Product; href: string; language: Language }) {
  const text = catalogueCopy[language]
  const pots = [...new Set(product.formats.map(format => format.pot))].map(pot => pot + ' L')
  return (
    <article className="plant-card">
      <a href={href}>
        <div className="plant-card-photo"><ProductPhoto product={product} language={language} /></div>
        <p className="plant-group">{text.groups[product.category]}</p>
        <h3>{product.name}<Arrow direction="diagonal" /></h3>
        <p className="plant-pots">{pots.slice(0, 4).join(' · ')}{pots.length > 4 ? '…' : ''}</p>
      </a>
    </article>
  )
}

export function FeaturedPlants({ links, language }: { links: SiteLinks; language: Language }) {
  const rail = useRef<HTMLDivElement>(null)
  const text = catalogueCopy[language]
  const featured = ['olea-europaea', 'trachycarpus-fortunei', 'yucca-rostrata', 'abelia', 'aucuba', 'arbutus-unedo']
  function move(direction: number) {
    const element = rail.current
    element?.scrollBy({ left: direction * element.clientWidth * .78, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return (
    <section className="featured-plants" id="destacadas" aria-labelledby="titulo-destacadas">
      <div className="shell">
        <div className="catalogue-section-heading" data-reveal>
          <div><h2 id="titulo-destacadas">{text.featured}</h2><p>{text.selection}</p></div>
          <a className="button button-outline" href={links.catalogue}>{text.viewAll}<Arrow /></a>
        </div>
        <div className="featured-rail" ref={rail} role="region" aria-label={text.featured} tabIndex={0} data-reveal>
          {featured.map(id => <PlantCard key={id} product={products.find(product => product.id === id)!} href={links.product(id)} language={language} />)}
        </div>
        <div className="rail-controls">
          <button type="button" aria-label={text.previous} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label={text.next} onClick={() => move(1)}>→</button>
        </div>
      </div>
    </section>
  )
}

const pageSize = 9
const catalogueKeys = ['q', ...filterKeys, 'pagina']

function listingParams(params: URLSearchParams) {
  const listing = new URLSearchParams()
  for (const key of catalogueKeys) {
    for (const value of params.getAll(key)) {
      if (value) listing.append(key, value)
    }
  }
  return listing
}

function ProductDetail({ product, links, language, filters }: {
  product: Product
  links: SiteLinks
  language: Language
  filters: URLSearchParams
}) {
  const [format, setFormat] = useState('')
  const formatsDialog = useRef<HTMLDialogElement>(null)
  const text = catalogueCopy[language]
  const back = new URL(links.catalogue, window.location.href)
  filters.forEach((value, key) => back.searchParams.append(key, value))

  return (
    <section className="plant-detail shell">
      <a className="text-link" href={back.href}>← {text.back}</a>
      <div className="plant-detail-grid">
        <div>
          <div className="plant-detail-photo"><ProductPhoto product={product} language={language} priority /></div>
          {product.photo && <p className="field-hint">{text.reference}</p>}
        </div>
        <div className="plant-detail-copy">
          <p className="plant-group">{text.groups[product.category]}</p>
          <h1>{product.name}</h1>
          <p>{text.professional}</p>
          <label htmlFor="formato-planta">{text.choose}</label>
          <select id="formato-planta" value={format} onChange={event => setFormat(event.target.value)}>
            <option value="">{text.undecided}</option>
            {product.formats.map((item, index) => <option value={index} key={index}>{item.variety} · {item.pot} L{item.measure !== '-' ? ' · ' + item.measure : ''}</option>)}
          </select>
          <a className="button button-primary" href={links.productInquiry(product.id, format)}>{text.action}<Arrow /></a>
          <button className="button button-outline formats-trigger" type="button" aria-haspopup="dialog" aria-controls="formatos-referencia" onClick={() => formatsDialog.current?.showModal()}>
            {text.formats}<span className="filter-disclosure" aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog className="catalogue-dialog plant-formats" id="formatos-referencia" ref={formatsDialog} aria-labelledby="formatos-titulo">
        <div className="catalogue-dialog-header">
          <h2 id="formatos-titulo">{text.formats}</h2>
          <button className="catalogue-dialog-close" type="button" aria-label={text.close} onClick={() => formatsDialog.current?.close()}>×</button>
        </div>
        <div className="catalogue-dialog-body formats-scroll" tabIndex={0} role="region" aria-label={text.formats}>
          <table>
            <caption>{product.name}</caption>
            <thead>
              <tr><th scope="col">{text.variety}</th><th scope="col">{text.pot}</th><th scope="col">{text.measure}</th></tr>
            </thead>
            <tbody>{product.formats.map((item, index) => (
              <tr key={index}>
                <th scope="row">{item.variety}</th>
                <td>{item.pot} L</td>
                <td>{item.measure === '-' ? text.noMeasure : item.measure}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </dialog>
    </section>
  )
}

const pots = [...new Set(products.flatMap(product => product.formats.map(format => format.pot)))]
  .sort((a, b) => parseFloat(a.replace(',', '.')) - parseFloat(b.replace(',', '.')))

function CatalogueListing({ links, language, initial }: { links: SiteLinks; language: Language; initial: URLSearchParams }) {
  const text = catalogueCopy[language]
  const [params, setParams] = useState(() => listingParams(initial))
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 48rem)').matches)
  const filtersDialog = useRef<HTMLDialogElement>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const search = params.get('q') ?? ''

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 48rem)')
    function resize() {
      if (!mediaQuery.matches) filtersDialog.current?.close()
      setCompact(mediaQuery.matches)
    }
    mediaQuery.addEventListener('change', resize)
    return () => mediaQuery.removeEventListener('change', resize)
  }, [])

  const facets = [
    {
      key: 'grupo',
      label: text.category,
      entries: categories.map(category => ({ value: category, label: text.groups[category] })),
      matches: (product: Product, value: string) => product.category === value,
    },
    {
      key: 'maceta',
      label: text.pot,
      entries: pots.map(pot => ({ value: pot, label: pot + ' L' })),
      matches: (product: Product, value: string) => product.formats.some(format => format.pot === value),
    },
    {
      key: 'foto',
      label: text.photo,
      entries: [{ value: 'yes', label: text.withPhoto }, { value: 'no', label: text.withoutPhoto }],
      matches: (product: Product, value: string) => Boolean(product.photo) === (value === 'yes'),
    },
  ] satisfies { key: FilterKey; label: string; entries: { value: string; label: string }[]; matches: (product: Product, value: string) => boolean }[]

  const query = normalize(search.trim())
  const searched = products.filter(product => normalize([
    product.name, text.groups[product.category], ...product.formats.map(format => format.variety),
  ].join(' ')).includes(query))

  const selected = facets.map(facet => ({
    ...facet,
    values: [...new Set(params.getAll(facet.key))].filter(value => facet.entries.some(entry => entry.value === value)),
  }))

  function matchesFilters(product: Product, ignore?: FilterKey) {
    return selected.every(facet => facet.key === ignore || !facet.values.length || facet.values.some(value => facet.matches(product, value)))
  }

  const filtered = searched.filter(product => matchesFilters(product))
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const requestedPage = Number(params.get('pagina'))
  const page = Number.isSafeInteger(requestedPage) ? Math.min(pageCount, Math.max(1, requestedPage)) : 1
  const pageStart = (page - 1) * pageSize
  const visibleProducts = filtered.slice(pageStart, pageStart + pageSize)
  const groups: FilterGroup[] = selected.map(facet => {
    const candidates = searched.filter(product => matchesFilters(product, facet.key))
    return {
      key: facet.key,
      label: facet.label,
      selected: facet.values,
      options: facet.entries.map(entry => ({
        ...entry,
        count: candidates.filter(product => facet.matches(product, entry.value)).length,
      })),
    }
  })
  const chips = groups.flatMap(group => group.options
    .filter(option => group.selected.includes(option.value))
    .map(option => ({ ...option, key: group.key })))

  function updateParams(next: URLSearchParams, keepPage = false) {
    if (!keepPage) next.delete('pagina')
    const url = new URL(window.location.href)
    for (const key of catalogueKeys) url.searchParams.delete(key)
    next.forEach((value, key) => url.searchParams.append(key, value))
    window.history.replaceState(window.history.state, '', url)
    setParams(next)
  }

  function goToPage(number: number) {
    const next = new URLSearchParams(params)
    if (number === 1) next.delete('pagina')
    else next.set('pagina', String(number))
    updateParams(next, true)
    searchInput.current?.scrollIntoView({ block: 'center' })
  }

  function updateSearch(value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set('q', value)
    else next.delete('q')
    updateParams(next)
  }

  function toggleFilter(key: FilterKey, value: string) {
    const next = new URLSearchParams(params)
    if (next.getAll(key).includes(value)) next.delete(key, value)
    else next.append(key, value)
    updateParams(next)
  }

  const filters = <CatalogueFilters groups={groups} language={language} onToggle={toggleFilter} />
  const clear = chips.length > 0 && (
    <button className="filter-text-button" type="button" onClick={event => {
      event.currentTarget.closest('dialog')?.querySelector<HTMLButtonElement>('.catalogue-dialog-close')?.focus()
      if (!compact) searchInput.current?.focus({ preventScroll: true })
      const next = new URLSearchParams(params)
      for (const key of filterKeys) next.delete(key)
      updateParams(next)
    }}>{text.clear}</button>
  )

  return (
    <section className="catalogue-page shell">
      <header className="catalogue-intro"><h1>{text.title}</h1><p>{text.intro}</p><p className="field-hint">{text.selection}</p></header>
      <div className="catalogue-layout">
        {!compact && (
          <aside className="catalogue-sidebar" aria-labelledby="catalogue-filters-title">
            <div className="catalogue-sidebar-header">
              <h2 id="catalogue-filters-title"><FilterIcon />{text.filters}</h2>
              {clear}
            </div>
            {filters}
          </aside>
        )}
        <div className="catalogue-results">
          <label htmlFor="busqueda-catalogo">{text.search}</label>
          <input ref={searchInput} type="search" id="busqueda-catalogo" value={search} placeholder={text.placeholder} onChange={event => updateSearch(event.target.value)} />
          <div className="catalogue-results-bar">
            {compact && (
              <button className="button button-outline filter-mobile-trigger" type="button" aria-haspopup="dialog" aria-controls="catalogue-filter-sheet" onClick={() => filtersDialog.current?.showModal()}>
                <FilterIcon />{text.filters}{chips.length > 0 && <span className="filter-selection-count">{chips.length}</span>}
              </button>
            )}
            <p className="catalogue-count" aria-live="polite">{text.results(filtered.length)}</p>
          </div>
          {chips.length > 0 && (
            <ul className="catalogue-active-filters">
              {chips.map(chip => (
                <li key={chip.key + chip.value}>
                  <button type="button" aria-label={text.remove + ' ' + chip.label} onClick={() => {
                    toggleFilter(chip.key, chip.value)
                    searchInput.current?.focus({ preventScroll: true })
                  }}>{chip.label}<span aria-hidden="true">×</span></button>
                </li>
              ))}
            </ul>
          )}
          <div className="plant-grid">
            {visibleProducts.map(product => <PlantCard key={product.id} product={product} href={links.product(product.id, params)} language={language} />)}
          </div>
          {pageCount > 1 && (
            <nav className="catalogue-pagination" aria-label={text.pagination}>
              <button type="button" aria-label={text.previousPage} disabled={page === 1} onClick={() => goToPage(page - 1)}>
                <span aria-hidden="true">←</span>
              </button>
              {Array.from({ length: pageCount }, (_, index) => {
                const number = index + 1
                return (
                  <button key={number} type="button" aria-label={text.page(number)}
                    aria-current={page === number ? 'page' : undefined}
                    onClick={() => goToPage(number)}>
                    {number}
                  </button>
                )
              })}
              <button type="button" aria-label={text.nextPage} disabled={page === pageCount} onClick={() => goToPage(page + 1)}>
                <span aria-hidden="true">→</span>
              </button>
            </nav>
          )}
          {!filtered.length && <div className="catalogue-empty"><p>{text.empty}</p></div>}
        </div>
      </div>
      {compact && (
        <dialog className="catalogue-dialog catalogue-filter-sheet" id="catalogue-filter-sheet" ref={filtersDialog} aria-labelledby="catalogue-filters-title">
          <div className="catalogue-dialog-header">
            <h2 id="catalogue-filters-title"><FilterIcon />{text.filters}</h2>
            <button type="button" className="catalogue-dialog-close" aria-label={text.close} onClick={() => filtersDialog.current?.close()}>×</button>
          </div>
          <div className="catalogue-dialog-body">{filters}</div>
          <div className="catalogue-sheet-footer">
            {clear}
            <button className="button button-primary" type="button" onClick={() => filtersDialog.current?.close()}>
              {text.showResults}<span>({filtered.length})</span>
            </button>
          </div>
        </dialog>
      )}
    </section>
  )
}

export function CataloguePage({ links, language }: { links: SiteLinks; language: Language }) {
  const text = catalogueCopy[language]
  const initial = new URLSearchParams(window.location.search)
  const id = initial.get('especie')
  const product = products.find(item => item.id === id)

  if (product) return <ProductDetail key={product.id} product={product} links={links} language={language} filters={listingParams(initial)} />
  if (id) return <section className="catalogue-page shell"><h1>{text.notFound}</h1><a className="text-link" href={links.catalogue}>{text.back}<Arrow /></a></section>
  return <CatalogueListing links={links} language={language} initial={initial} />
}
