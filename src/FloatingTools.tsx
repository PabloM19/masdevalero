import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import type { Copy, Language } from './content/types'
import { assistantCopy } from './content/assistant'
import { identifyIntent, type AssistantRequest } from './assistantIntent'
import { Arrow } from './controls'
import type { InquiryEntry } from './inquiryModel'
import { isOlivesPage, isInteriorPage, type SiteLinks } from './navigation'

type Props = {
  copy: Copy
  language: Language
  links: SiteLinks
  startInquiry: (entry: InquiryEntry) => void
  showSpecialty: (family: NonNullable<InquiryEntry['family']>) => void
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M20.5 11.25a7.9 7.9 0 0 1-8.25 7.5 9.1 9.1 0 0 1-2.7-.39L5 20l1.2-3.6a7 7 0 0 1-2.2-5.15 7.9 7.9 0 0 1 8.25-7.5 7.9 7.9 0 0 1 8.25 7.5Z" />
      <path strokeLinecap="round" d="M8.5 11.25h7.5" />
    </svg>
  )
}

export function FloatingTools({ copy, language, links, startInquiry, showSpecialty }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [request, setRequest] = useState<AssistantRequest | null>(null)
  const text = assistantCopy[language]
  const defaultFamily = isOlivesPage ? 'olivos' : undefined
  const family = request?.family

  useEffect(() => {
    if (open && request) result.current?.scrollIntoView({ block: 'nearest' })
  }, [open, request])

  useEffect(() => {
    const panel = dialog.current
    const viewport = window.visualViewport
    if (!open || !panel || !viewport) return
    function fitViewport() {
      if (!panel || !viewport) return
      const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
      panel.style.setProperty('--assistant-viewport-inset', `${inset}px`)
    }
    fitViewport()
    viewport.addEventListener('resize', fitViewport)
    viewport.addEventListener('scroll', fitViewport)
    return () => {
      viewport.removeEventListener('resize', fitViewport)
      viewport.removeEventListener('scroll', fitViewport)
      panel.style.removeProperty('--assistant-viewport-inset')
    }
  }, [open])

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!query.trim()) return
    setRequest(identifyIntent(query))
    setQuery('')
  }

  function useResult(event: MouseEvent<HTMLAnchorElement>, entry?: InquiryEntry, specialty?: NonNullable<InquiryEntry['family']>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    dialog.current?.close()
    if (entry) startInquiry(entry)
    if (specialty) showSpecialty(specialty)
  }

  let response: { message: string; label: string; href: string; entry?: InquiryEntry; specialty?: NonNullable<InquiryEntry['family']> } | undefined
  if (request) {
    const [message, label] = text.responses[request.intent]
    response = { message, label, href: links.contact }
    if (request.intent === 'quote' || request.intent === 'availability' || request.intent === 'visit') {
      const entry = { reason: request.intent, family }
      response.href = isInteriorPage ? links.enquire(entry) : links.contact
      response.entry = isInteriorPage ? undefined : entry
    } else if (request.intent === 'location') {
      response.href = links.nursery
    } else if (request.intent === 'explore') {
      if (family === 'olivos' && !isOlivesPage) {
        response.href = links.olives
        response.label = copy.specialties.seeOlives
      } else if (family) {
        response.href = isInteriorPage ? links.specialty(family) : links.specialties
        response.specialty = isInteriorPage ? undefined : family
      } else {
        response.href = links.specialties
      }
    }
  }

  return (
    <>
      <a className="floating-control floating-top" href="#inicio" aria-label={copy.footer.top} onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        if (window.location.hash) {
          const url = new URL(window.location.href)
          url.hash = ''
          window.history.replaceState(null, '', url)
        }
        document.getElementById('inicio')?.focus({ preventScroll: true })
        window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
      }}>
        <span className="floating-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5m-5.5 5.5L12 5l5.5 5.5" />
          </svg>
        </span>
        <span className="floating-label" aria-hidden="true">{copy.footer.top}</span>
      </a>
      <button
        className="floating-control assistant-launcher"
        type="button"
        aria-label={text.launch}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls="asistente"
        onClick={() => { dialog.current?.showModal(); setOpen(true) }}
      >
        <span className="floating-icon"><ChatIcon /></span>
        <span className="floating-label" aria-hidden="true">{text.launch}</span>
      </button>

      <dialog
        className="assistant-dialog"
        id="asistente"
        ref={dialog}
        aria-labelledby="asistente-titulo"
        onClose={() => setOpen(false)}
      >
        <header className="assistant-header">
          <ChatIcon /><h2 id="asistente-titulo">{text.title}</h2>
          <button type="button" aria-label={text.close} autoFocus onClick={() => dialog.current?.close()}>×</button>
        </header>
        <div className="assistant-body">
          <p>{text.intro}</p>
          <div className="assistant-topics">
            {(['explore', 'availability', 'quote', 'visit', 'location'] as const).map((intent) => (
              <button type="button" key={intent} aria-pressed={request?.intent === intent} onClick={() => setRequest({
                intent, family: intent === 'availability' || intent === 'quote' ? defaultFamily : undefined,
              })}>
                {intent === 'explore' ? copy.nav.specialties : intent === 'location' ? text.location : copy.inquiry.reasons[intent]}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            {response && (
              <div className="assistant-result" ref={result} key={`${request?.intent}-${family ?? ''}`}>
                {family && <p className="assistant-subject">{copy.specialties.items[family].name}</p>}
                <p>{response.message}</p>
                <a className="text-link" href={response.href} onClick={(event) => useResult(event, response.entry, response.specialty)}>
                  {response.label}<Arrow />
                </a>
              </div>
            )}
          </div>
          <form className="assistant-search" onSubmit={search}>
            <label htmlFor="asistente-pregunta">{text.question}</label>
            <div>
              <input id="asistente-pregunta" value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder={text.placeholder} autoComplete="off" maxLength={160} required />
              <button className="button button-primary" type="submit">{text.search}</button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  )
}
