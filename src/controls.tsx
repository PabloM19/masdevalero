import { languages, type Language } from './content/types'

const arrows = { diagonal: '↗', down: '↓', up: '↑', right: '→' }
const languageNames = { es: 'Español', en: 'English', fr: 'Français' }

export function Arrow({ direction = 'diagonal' }: { direction?: keyof typeof arrows }) {
  return <span className="arrow" aria-hidden="true">{arrows[direction]}</span>
}

export function LanguagePicker({ label, language, onChange }: {
  label: string
  language: Language
  onChange: (language: Language) => void
}) {
  return (
    <div className="language-picker" role="group" aria-label={label}>
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={`${code.toUpperCase()} · ${languageNames[code]}`}
          aria-pressed={code === language}
          onClick={() => onChange(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
