import { useLayoutEffect, useState, type FormEvent, type ReactNode } from 'react'
import type { Copy, Language } from './content/types'
import { Arrow, LanguagePicker } from './controls'
import {
  activities,
  applyEntry,
  channels,
  emptyDraft,
  profiles,
  reasons,
  toggleInterest,
  updateDraft,
  validateStep,
  type Field,
  type InquiryDraft,
  type InquiryEntry,
  type Issue,
  type Step,
} from './inquiryModel'
import { families } from './media'

type FormCopy = Copy['inquiry']
type FormState = {
  draft: InquiryDraft
  step: Step
  issues: Issue[]
  editing: boolean
  complete: boolean
}

const initialState: FormState = { draft: emptyDraft, step: 1, issues: [], editing: false, complete: false }
const stepHeading = 'consulta-paso'

function fieldId(field: Field) {
  return `consulta-${field}`
}

export function useInquiry(entry: InquiryEntry) {
  const [state, setState] = useState(() => ({ ...initialState, draft: applyEntry(emptyDraft, entry) }))
  const [focusRequest, setFocusRequest] = useState<{ id: string; block: ScrollLogicalPosition } | null>(null)
  const { draft, step, issues, editing, complete } = state

  useLayoutEffect(() => {
    if (!focusRequest) return
    const element = document.getElementById(focusRequest.id)
    element?.focus({ preventScroll: true })
    element?.scrollIntoView({ block: focusRequest.block })
  }, [focusRequest])

  function start(entry: InquiryEntry) {
    setState((previous) => {
      const next = applyEntry(previous.complete ? emptyDraft : previous.draft, entry)
      const nextStep = entry.activity || validateStep(next, 1).length ? 1 : 2
      return { ...initialState, draft: next, step: nextStep }
    })
  }

  function update(changes: Partial<InquiryDraft>) {
    const next = updateDraft(draft, changes)
    const stillInvalid = validateStep(next, step)
    setState({ ...state, draft: next, issues: issues.filter((issue) => stillInvalid.some((item) => item.field === issue.field && item.code === issue.code)) })
  }

  function goTo(next: Step, fromReview = false) {
    setState({ ...state, step: next, issues: [], editing: fromReview })
    setFocusRequest({ id: stepHeading, block: 'nearest' })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const currentIssues = validateStep(draft, step)
    if (currentIssues.length) {
      setState({ ...state, issues: currentIssues })
      setFocusRequest({ id: fieldId(currentIssues[0].field), block: 'center' })
      return
    }

    if (step === 1) {
      if (editing && !validateStep(draft, 2).length) goTo(3)
      else goTo(2, editing)
    } else if (step === 2) {
      goTo(3)
    } else {
      setState({ ...state, complete: true, issues: [] })
      setFocusRequest({ id: 'consulta-confirmacion', block: 'start' })
    }
  }

  function restart() {
    setState(initialState)
    setFocusRequest({ id: stepHeading, block: 'nearest' })
  }

  return { draft, step, issues, complete, start, update, goTo, submit, restart }
}

type Flow = ReturnType<typeof useInquiry>
type FieldProps = {
  field: Field
  copy: FormCopy
  issues: Issue[]
  hint?: string
}

function fieldFeedback({ field, copy, issues, hint }: FieldProps) {
  const id = fieldId(field)
  const issue = issues.find((item) => item.field === field)
  const error = issue && copy.errors[issue.code]
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined

  return {
    id,
    error,
    attributes: { 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy },
  }
}

function Feedback({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return (
    <>
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </>
  )
}

function FieldControl(props: FieldProps & { children: (attributes: ReturnType<typeof fieldFeedback>['attributes'] & { id: string }) => ReactNode }) {
  const { field, copy, hint, children } = props
  const { id, error, attributes } = fieldFeedback(props)

  return (
    <div className="form-field">
      <label htmlFor={id}>{copy.fields[field]}</label>
      {children({ id, ...attributes })}
      <Feedback id={id} hint={hint} error={error} />
    </div>
  )
}

function Choices<Value extends string>(props: FieldProps & {
  options: readonly Value[]
  label: (value: Value) => string
  selected: readonly string[]
  onChoose: (value: Value) => void
  multiple?: boolean
}) {
  const { field, copy, hint, options, label, selected, onChoose, multiple } = props
  const { id, error, attributes } = fieldFeedback(props)

  return (
    <fieldset className="form-field choices">
      <legend>{copy.fields[field]}</legend>
      <div className="choice-grid">
        {options.map((value, index) => (
          <label className="choice" key={value}>
            <input
              {...attributes}
              id={index === 0 ? id : undefined}
              type={multiple ? 'checkbox' : 'radio'}
              name={id}
              value={value}
              checked={selected.includes(value)}
              onChange={() => onChoose(value)}
              required={!multiple}
            />
            <span>{label(value)}</span>
          </label>
        ))}
      </div>
      <Feedback id={id} hint={hint} error={error} />
    </fieldset>
  )
}

function ProfileFields({ flow, copy }: { flow: Flow; copy: FormCopy }) {
  const { draft, issues, update } = flow

  return (
    <div className="step-fields">
      <Choices
        field="profile"
        copy={copy}
        issues={issues}
        options={profiles}
        label={(profile) => copy.profiles[profile]}
        selected={[draft.profile]}
        onChoose={(profile) => update({ profile })}
      />
      {draft.profile === 'professional' && (
        <>
          <FieldControl field="activity" copy={copy} issues={issues}>
            {(attributes) => (
              <select {...attributes} required value={draft.activity} onChange={(event) => update({ activity: event.target.value as InquiryDraft['activity'] })}>
                <option value="" disabled>{copy.select}</option>
                {activities.map((activity) => <option value={activity} key={activity}>{copy.activities[activity]}</option>)}
              </select>
            )}
          </FieldControl>
          <FieldControl field="company" copy={copy} issues={issues}>
            {(attributes) => <input {...attributes} required value={draft.company} onChange={(event) => update({ company: event.target.value })} />}
          </FieldControl>
        </>
      )}
      {draft.profile === 'private' && <p className="branch-note">{copy.privateNote}</p>}
    </div>
  )
}

function NeedFields({ flow, copy, familyNames }: { flow: Flow; copy: FormCopy; familyNames: Copy['specialties']['items'] }) {
  const { draft, issues, update } = flow
  const availableReasons = draft.profile === 'professional' ? reasons : reasons.filter((reason) => reason !== 'terms')

  return (
    <div className="step-fields">
      <FieldControl field="reason" copy={copy} issues={issues}>
        {(attributes) => (
          <select {...attributes} required value={draft.reason} onChange={(event) => update({ reason: event.target.value as InquiryDraft['reason'] })}>
            <option value="" disabled>{copy.select}</option>
            {availableReasons.map((reason) => <option value={reason} key={reason}>{copy.reasons[reason]}</option>)}
          </select>
        )}
      </FieldControl>
      <Choices
        field="families"
        copy={copy}
        issues={issues}
        hint={copy.familiesHint}
        options={[...families, 'undecided'] as const}
        label={(family) => family === 'undecided' ? copy.undecided : familyNames[family].name}
        selected={draft.families}
        onChoose={(family) => update({ families: toggleInterest(draft.families, family) })}
        multiple
      />
      <FieldControl field="destination" copy={copy} issues={issues} hint={draft.reason === 'visit' ? copy.destinationVisitHint : copy.destinationHint}>
        {(attributes) => <input {...attributes} required value={draft.destination} onChange={(event) => update({ destination: event.target.value })} />}
      </FieldControl>
      <FieldControl field="description" copy={copy} issues={issues} hint={draft.reason ? copy.descriptionHints[draft.reason] : copy.defaultDescriptionHint}>
        {(attributes) => <textarea {...attributes} required rows={4} value={draft.description} onChange={(event) => update({ description: event.target.value })} />}
      </FieldControl>
    </div>
  )
}

function ContactFields({ flow, copy }: { flow: Flow; copy: FormCopy }) {
  const { draft, issues, update } = flow

  return (
    <div className="step-fields">
      <div className="contact-fields">
        <FieldControl field="contactName" copy={copy} issues={issues}>
          {(attributes) => <input {...attributes} required value={draft.contactName} onChange={(event) => update({ contactName: event.target.value })} />}
        </FieldControl>
        <FieldControl field="email" copy={copy} issues={issues}>
          {(attributes) => <input {...attributes} type="email" required value={draft.email} onChange={(event) => update({ email: event.target.value })} />}
        </FieldControl>
      </div>
      <Choices
        field="channel"
        copy={copy}
        issues={issues}
        options={channels}
        label={(channel) => copy.channels[channel]}
        selected={[draft.channel]}
        onChoose={(channel) => update({ channel })}
      />
      {draft.channel === 'phone' && (
        <FieldControl field="phone" copy={copy} issues={issues}>
          {(attributes) => <input {...attributes} type="tel" required value={draft.phone} onChange={(event) => update({ phone: event.target.value })} />}
        </FieldControl>
      )}
    </div>
  )
}

function Summary({ flow, copy, full = false }: { flow: Flow; copy: Copy; full?: boolean }) {
  const { draft } = flow
  const text = copy.inquiry
  const entries: [Field, string][] = [['profile', draft.profile ? text.profiles[draft.profile] : '']]

  if (draft.profile === 'professional' && draft.activity) {
    entries.push(['activity', text.activities[draft.activity]], ['company', draft.company])
  }
  if (draft.reason) entries.push(['reason', text.reasons[draft.reason]])
  entries.push(
    ['families', draft.families.map((family) => family === 'undecided' ? text.undecided : copy.specialties.items[family].name).join(', ')],
    ['destination', draft.destination],
  )
  if (full) {
    entries.push(['description', draft.description], ['contactName', draft.contactName], ['email', draft.email])
    if (draft.channel) entries.push(['channel', text.channels[draft.channel]])
    if (draft.channel === 'phone') entries.push(['phone', draft.phone])
  }

  return (
    <dl className="summary-list">
      {entries.map(([field, value]) => (
        <div key={field}>
          <dt>{text.fields[field]}</dt>
          <dd>{value.trim()}</dd>
        </div>
      ))}
    </dl>
  )
}

function StepForm({ flow, copy }: { flow: Flow; copy: Copy }) {
  const { draft, step, goTo, submit } = flow
  const text = copy.inquiry
  const interest = draft.families.map((family) => family === 'undecided' ? text.undecided : copy.specialties.items[family].name)
  const context = draft.reason ? [text.reasons[draft.reason], ...interest] : interest

  return (
    <form className="inquiry-form" onSubmit={submit} noValidate autoComplete="off">
      <div className="form-progress">
        <p>{text.step(step)}</p>
        <div className="form-progress-track" aria-hidden="true">
          {[1, 2, 3].map((part) => <span className={part <= step ? 'is-active' : undefined} key={part} />)}
        </div>
      </div>
      <h3 id={stepHeading} tabIndex={-1}>{text.steps[step]}</h3>
      {step === 1 && context.length > 0 && <p className="inquiry-context">{context.join(' · ')}</p>}
      {step === 1 && <ProfileFields copy={text} flow={flow} />}
      {step === 2 && <NeedFields copy={text} flow={flow} familyNames={copy.specialties.items} />}
      {step === 3 && (
        <>
          <ContactFields copy={text} flow={flow} />
          <div className="review-summary">
            <h4>{text.review}</h4>
            <Summary copy={copy} flow={flow} />
            <div className="summary-actions">
              <button className="button button-outline" type="button" onClick={() => goTo(1, true)}>{text.editProfile}</button>
              <button className="button button-outline" type="button" onClick={() => goTo(2, true)}>{text.editNeed}</button>
            </div>
          </div>
        </>
      )}
      <div className="form-actions">
        {step > 1 && (
          <button className="button button-outline" type="button" onClick={() => goTo(step === 3 ? 2 : 1)}>
            {text.previous}
          </button>
        )}
        <button className="button button-primary" type="submit">
          {step === 3 ? text.simulate : text.next}<Arrow direction="right" />
        </button>
      </div>
    </form>
  )
}

function Confirmation({ flow, copy }: { flow: Flow; copy: Copy }) {
  const text = copy.inquiry
  const { draft } = flow

  return (
    <div className="inquiry-confirmation">
      <h3 id="consulta-confirmacion" tabIndex={-1}>{text.confirmed}</h3>
      <p>{text.simulationResult}</p>
      {draft.reason === 'visit' && <p>{text.visitResult}</p>}
      <div className="confirmation-preview">
        <h4>{text.confirmationTitle}</h4>
        <p>{text.confirmationBody}</p>
      </div>
      <details className="email-preview">
        <summary>{text.previewEmail}</summary>
        <div className="email-copy">
          <p className="email-status">{text.emailStatus}</p>
          <dl className="email-head">
            <div><dt>{text.recipient}</dt><dd>{draft.email.trim()}</dd></div>
            <div><dt>{text.subject}</dt><dd>{text.emailSubject}</dd></div>
          </dl>
          <p>{text.emailGreeting(draft.contactName.trim())}</p>
          <p>{text.emailIntro(draft.reason ? text.reasons[draft.reason] : '')}</p>
          <p>{text.emailFollowup}</p>
          <h4>{text.review}</h4>
          <Summary copy={copy} flow={flow} full />
          <p>Mas de Valero</p>
        </div>
      </details>
      <div className="form-actions">
        <a className="text-link" href="#inicio">{text.backHome}<Arrow direction="up" /></a>
        <button className="button button-primary" type="button" onClick={flow.restart}>{text.restart}<Arrow direction="right" /></button>
      </div>
    </div>
  )
}

export function InquirySection({ copy, flow, language, changeLanguage }: {
  copy: Copy
  flow: Flow
  language: Language
  changeLanguage: (language: Language) => void
}) {
  const text = copy.inquiry

  return (
    <section className="inquiry-section" id="consulta" tabIndex={-1} aria-labelledby="titulo-consulta">
      <div className="shell inquiry-layout">
        <div className="inquiry-intro" data-reveal>
          <h2 id="titulo-consulta">{text.title}</h2>
          <p>{text.description}</p>
        </div>
        <div className="inquiry-panel" data-reveal>
          <div className="inquiry-notice">
            <p>{text.demo}</p>
            <LanguagePicker label={copy.nav.language} language={language} onChange={changeLanguage} />
          </div>
          {flow.complete ? <Confirmation copy={copy} flow={flow} /> : <StepForm copy={copy} flow={flow} />}
        </div>
        <aside className="inquiry-help" aria-labelledby="titulo-ayuda">
          <h3 id="titulo-ayuda">{text.helpTitle}</h3>
          {text.help.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </aside>
      </div>
    </section>
  )
}
