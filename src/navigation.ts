import type { Language } from './content/types'
import { reasons, type InquiryEntry } from './inquiryModel'
import type { Family } from './media'
import { products, inquiryFamily, type Category } from './catalogue'

export const isOlivesPage = document.getElementById('root')?.dataset.page === 'olivos'
export const isCataloguePage = document.getElementById('root')?.dataset.page === 'catalogo'
export const isPortalPage = document.getElementById('root')?.dataset.page === 'portal'
export const isInteriorPage = isOlivesPage || isCataloguePage || isPortalPage
export const siteRoot = isInteriorPage ? '../' : './'
const oliveAvailability = { family: 'olivos', reason: 'availability' } as const satisfies InquiryEntry

export function initialInquiryEntry(families: readonly Family[]): InquiryEntry {
  const params = new URLSearchParams(window.location.search)
  const product = products.find(item => item.id === params.get('especie'))
  if (product && !isCataloguePage) {
    const format = product.formats[Number(params.get('formato'))]
    return {
      family: inquiryFamily(product),
      reason: 'availability',
      description: [product.name, params.has('formato') && format ? `${format.variety} · ${format.pot} L${format.measure !== '-' ? ' · ' + format.measure : ''}` : ''].filter(Boolean).join(' — '),
    }
  }
  return {
    family: families.find((family) => family === params.get('familia')),
    reason: reasons.find((reason) => reason !== 'terms' && reason === params.get('motivo')),
  }
}

export function siteLinks(language: Language) {
  const languageParams: Record<string, string> = language === 'es' ? {} : { lang: language }
  const languageQuery = language === 'es' ? '' : `?lang=${language}`
  const home = isInteriorPage ? `${siteRoot}${languageQuery}` : ''

  function enquire({ family, reason }: InquiryEntry) {
    const params = new URLSearchParams(languageParams)
    if (family) params.set('familia', family)
    if (reason) params.set('motivo', reason)
    return `${siteRoot}?${params}#consulta`
  }

  return {
    home: home || '#inicio',
    specialties: `${home}#especialidades`,
    nursery: `${home}#vivero`,
    portal: `${siteRoot}portal/${languageQuery}`,
    catalogue: `${siteRoot}catalogo/${languageQuery}`,
    catalogueFor: (groups: Category[]) => {
      const params = new URLSearchParams(languageParams)
      for (const group of groups) params.append('grupo', group)
      return `${siteRoot}catalogo/?${params}`
    },
    product: (id: string, filters?: URLSearchParams) => {
      const params = new URLSearchParams({ ...languageParams, especie: id })
      filters?.forEach((value, key) => params.append(key, value))
      return `${siteRoot}catalogo/?${params}`
    },
    productInquiry: (id: string, format: string) => {
      const params = new URLSearchParams({ ...languageParams, especie: id })
      if (format !== '') params.set('formato', format)
      return `${siteRoot}?${params}#consulta`
    },
    contact: `${home}#consulta`,
    olives: `${siteRoot}olivos/${languageQuery}`,
    oliveAvailability: enquire(oliveAvailability),
    enquire,
    specialty: (family: Family) => {
      const params = new URLSearchParams({ ...languageParams, especialidad: family })
      return `${siteRoot}?${params}#especialidades`
    },
  }
}

export type SiteLinks = ReturnType<typeof siteLinks>
