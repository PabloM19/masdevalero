import { RotateCcw, ShoppingBasket } from 'lucide-react'
import { useState } from 'react'
import type { Language } from './content/types'
import type { PortalCopy } from './content/portal'
import { Arrow } from './controls'
import { basketTotal, formatLabel, inventoryItems, unitsIn, type Basket, type Delivery, type Order } from './portalModel'
import { StockThumbnail } from './PortalStock'

type OrderCopy = { text: PortalCopy; money: (price: number) => string }

export function PortalBasket({ basket, text, money, available, update, checkout, goToStock }: OrderCopy & {
  basket: Basket
  available: (code: string) => number
  update: (code: string, quantity: number) => void
  checkout: (delivery: Delivery, destination: string) => void
  goToStock: () => void
}) {
  const [delivery, setDelivery] = useState<Delivery>('pickup')
  const [destination, setDestination] = useState('')
  const lines = Object.entries(basket)
  const stockChanged = lines.some(([code, quantity]) => quantity > available(code))

  return (
    <section className="portal-work-section" aria-labelledby="portal-basket-title">
      <h1 id="portal-basket-title">{text.basketTitle}</h1>
      {!lines.length ? (
        <div className="portal-empty">
          <p>{text.emptyBasket}</p>
          <button type="button" className="button button-outline" onClick={goToStock}>{text.continue}<ShoppingBasket size={17} strokeWidth={1.75} aria-hidden="true" /></button>
        </div>
      ) : (
        <div className="portal-checkout">
          <ul className="portal-basket-lines">
            {lines.map(([code, quantity]) => {
              const item = inventoryItems.get(code)
              if (!item) return null
              return (
                <li key={code} className="portal-basket-line">
                  <div className="portal-plant">
                    <StockThumbnail group={item.group} text={text} />
                    <div><h3>{item.group.name}</h3><p>{formatLabel(item.format)}</p><p>{code}</p></div>
                  </div>
                  <div className="portal-line-controls">
                    <div className="portal-stepper" role="group" aria-label={text.quantity + ' · ' + item.group.name}>
                      <button type="button" aria-label={`− ${text.quantity} · ${item.group.name}`}
                        disabled={quantity <= 1} onClick={() => update(code, quantity - 1)}>−</button>
                      <span>{quantity}</span>
                      <button type="button" aria-label={`+ ${text.quantity} · ${item.group.name}`}
                        disabled={quantity >= available(code)} onClick={() => update(code, quantity + 1)}>+</button>
                    </div>
                    <button className="portal-link" type="button" onClick={() => update(code, 0)}>{text.remove}</button>
                  </div>
                  <strong className="portal-line-total">{money(item.format.price * quantity)}</strong>
                  {quantity > available(code) && <p className="portal-line-warning">{available(code)} {text.units} {text.available}</p>}
                </li>
              )
            })}
          </ul>
          <form className="portal-order-summary" onSubmit={event => {
            event.preventDefault()
            if (!stockChanged && (delivery === 'pickup' || destination.trim())) checkout(delivery, destination.trim())
          }}>
            <h2>{text.review}</h2>
            <div className="portal-subtotal"><span>{text.total} · {unitsIn(basket)} {text.units}</span><strong>{money(basketTotal(basket))}</strong></div>
            <p>{text.totalNote}</p>
            <fieldset>
              <legend>{text.logistics}</legend>
              <label><input type="radio" name="portal-delivery" checked={delivery === 'pickup'} onChange={() => setDelivery('pickup')} />{text.pickup}</label>
              <label><input type="radio" name="portal-delivery" checked={delivery === 'delivery'} onChange={() => setDelivery('delivery')} />{text.delivery}</label>
            </fieldset>
            {delivery === 'delivery' && (
              <label className="portal-destination">{text.destination}
                <input type="text" required maxLength={120} value={destination} onChange={event => setDestination(event.target.value)} />
              </label>
            )}
            {stockChanged && <p className="portal-line-warning" role="alert">{text.notEnough}</p>}
            <button type="submit" className="button button-primary" disabled={stockChanged || (delivery === 'delivery' && !destination.trim())}>{text.checkout}<Arrow /></button>
          </form>
        </div>
      )}
    </section>
  )
}

export function PortalOrders({ orders, text, money, language, repeat, importFile, confirmed }: OrderCopy & {
  orders: Order[]
  language: Language
  repeat: (order: Order) => void
  importFile: (file: File) => void
  confirmed: string
}) {
  const date = new Intl.DateTimeFormat(language, { dateStyle: 'medium' })
  return (
    <section className="portal-work-section" aria-labelledby="portal-orders-title">
      <h1 id="portal-orders-title">{text.history}</h1>
      <div className="portal-history">
        <div className="portal-history-list">
          {!orders.length && <p className="portal-empty">{text.emptyOrders}</p>}
          {orders.map(order => (
            <article key={order.id} className="portal-history-order">
              <div className="portal-history-head">
                <div>
                  <h3>{order.id}</h3>
                  <p>{date.format(new Date(order.date))} · {unitsIn(order.lines)} {text.units}</p>
                </div>
                <div><p>{text.status}</p><strong>{money(order.total)}</strong></div>
              </div>
              <details open={confirmed === order.id}>
                <summary>{text.details}</summary>
                <ul>
                  {Object.entries(order.lines).map(([code, quantity]) => {
                    const item = inventoryItems.get(code)
                    if (!item) return null
                    return <li key={code}><span><strong>{item.group.name}</strong> · {formatLabel(item.format)}</span><span>{quantity} {text.units}</span></li>
                  })}
                </ul>
                <p>{order.delivery === 'pickup' ? text.pickup : `${text.delivery} · ${order.destination}`}</p>
              </details>
              <button className="button button-outline" type="button" onClick={() => repeat(order)}>{text.reorder}<RotateCcw size={17} strokeWidth={1.75} aria-hidden="true" /></button>
            </article>
          ))}
        </div>
        <aside className="portal-csv" aria-labelledby="portal-csv-title">
          <h2 id="portal-csv-title">{text.csv}</h2>
          <p id="portal-csv-help">{text.csvHelp}</p>
          <a className="text-link" download="mas-de-valero-pedido.csv"
            href={'data:text/csv;charset=utf-8,' + encodeURIComponent('codigo;unidades\nMV-001-01;4\n')}>{text.csvExample}<Arrow direction="down" /></a>
          <input type="file" accept=".csv,text/csv" aria-labelledby="portal-csv-title" aria-describedby="portal-csv-help" onChange={event => {
            const file = event.target.files?.[0]
            if (file) importFile(file)
            event.target.value = ''
          }} />
        </aside>
      </div>
    </section>
  )
}
