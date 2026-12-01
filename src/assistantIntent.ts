import type { Family } from './media'

export type Intent = 'availability' | 'quote' | 'visit' | 'location' | 'explore' | 'contact' | 'unknown'
export type AssistantRequest = { intent: Intent; family?: Family }

const familyPatterns: [Family, RegExp][] = [
  ['olivos', /\b(olivos?|olives?|oliviers?|olea)\b/],
  ['palmeras', /\b(palmeras?|palms?|palmiers?|trachycarpus)\b/],
  ['yuccas', /\b(yuccas?|rostrata)\b/],
  ['otras', /\b(arbustos?|arbustes?|shrubs?|frutales?|fruitiers?|trepadoras?|climbers?)\b/],
]

const intentPatterns: [Intent, RegExp][] = [
  ['visit', /\b(visit\w*|rendez.?vous|appointment|cita|tour)\b/],
  ['quote', /\b(presupuest\w*|preci\w*|cuanto cuesta|cotiz\w*|quot\w*|price\w*|cost\w*|devis|prix|tarif\w*)\b/],
  ['availability', /\b(disponib\w*|stock|availab\w*|existencias|teneis|tienen|avez vous|do you have|hay)\b/],
  ['location', /\b(donde|where|ou|direccion|address|adresse|ubicacion|location|segorbe|acceso|itineraire|como llegar|how to get|comment venir)\b/],
  ['contact', /\b(contact\w*|email|courriel|correo|telefono|phone|telephone)\b/],
  ['explore', /\b(especialidad\w*|specialit\w*|catalog\w*|familias?|gamme|range|plantas?|plants?|plantes?|vivero|nursery|pepiniere)\b/],
]

export function identifyIntent(query: string): AssistantRequest {
  const words = query.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ')
  const matches = familyPatterns.filter(([, pattern]) => pattern.test(words))
  const family = matches.length === 1 ? matches[0][0] : undefined
  const intent = intentPatterns.find(([, pattern]) => pattern.test(words))?.[0]

  return { intent: intent ?? (matches.length ? 'explore' : 'unknown'), family }
}
