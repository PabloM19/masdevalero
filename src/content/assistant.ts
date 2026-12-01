import type { Intent } from '../assistantIntent'
import type { Language } from './types'

type AssistantCopy = {
  title: string
  launch: string
  intro: string
  question: string
  placeholder: string
  search: string
  close: string
  location: string
  responses: Record<Intent, [string, string]>
}

export const assistantCopy: Record<Language, AssistantCopy> = {
  es: {
    title: 'Asistente del vivero',
    launch: 'Asistente',
    intro: '¿Qué necesitas? Elige un tema o escribe tu pregunta.',
    question: 'Tu pregunta',
    placeholder: 'Ej. Precio de olivos',
    search: 'Buscar',
    close: 'Cerrar asistente',
    location: 'Ubicación',
    responses: {
      availability: ['La disponibilidad depende de la planta, el formato y la cantidad. Puedes indicar esos datos en la consulta.', 'Consultar disponibilidad'],
      quote: ['Para orientar un presupuesto, indica qué planta buscas, la cantidad aproximada y el destino.', 'Solicitar presupuesto'],
      visit: ['El vivero está en Segorbe. Indica qué quieres ver y cuándo te vendría bien para plantear una visita.', 'Consultar una visita'],
      location: ['Partida Mas de Valero s/n, 12400 Segorbe, Castellón, España.', 'Conocer el vivero'],
      explore: ['Puedes explorar olivos, palmeras, yuccas y otras familias del vivero.', 'Ver especialidades'],
      contact: ['Puedes indicar tu necesidad y tus datos de contacto en el formulario de consulta.', 'Ir al formulario'],
      unknown: ['Puedo orientarte sobre especialidades, disponibilidad, presupuestos o visitas. Prueba con uno de esos temas.', 'Ir al formulario'],
    },
  },
  en: {
    title: 'Nursery assistant',
    launch: 'Assistant',
    intro: 'What are you looking for? Choose a topic or enter a question.',
    question: 'Your question',
    placeholder: 'E.g. Olive tree prices',
    search: 'Search',
    close: 'Close assistant',
    location: 'Location',
    responses: {
      availability: ['Availability depends on the plant, size and quantity. You can include those details in your enquiry.', 'Enquire about availability'],
      quote: ['For a quote, tell us which plants you need, the approximate quantity and the destination.', 'Request a quote'],
      visit: ['The nursery is in Segorbe. Tell us what you would like to see and when you would like to visit.', 'Enquire about a visit'],
      location: ['Partida Mas de Valero s/n, 12400 Segorbe, Castellón, Spain.', 'Explore the nursery'],
      explore: ['Explore olive trees, palms, yuccas and other plant groups from the nursery.', 'Explore our specialities'],
      contact: ['Use the enquiry form to share what you need and provide contact details.', 'Go to the enquiry form'],
      unknown: ['I can help you find specialities, availability, quotes or nursery visits. Try one of those topics.', 'Go to the enquiry form'],
    },
  },
  fr: {
    title: 'Assistant de la pépinière',
    launch: 'Assistant',
    intro: 'Que recherchez-vous ? Choisissez un sujet ou saisissez une question.',
    question: 'Votre question',
    placeholder: 'Ex. Prix des oliviers',
    search: 'Rechercher',
    close: 'Fermer l’assistant',
    location: 'Adresse',
    responses: {
      availability: ['La disponibilité dépend des plantes, du format et de la quantité. Vous pouvez préciser ces éléments dans votre demande.', 'Se renseigner sur les disponibilités'],
      quote: ['Pour préparer un devis, indiquez les plantes recherchées, la quantité approximative et la destination.', 'Demander un devis'],
      visit: ['La pépinière se trouve à Segorbe. Indiquez ce que vous aimeriez voir et quand vous seriez disponible.', 'Se renseigner sur une visite'],
      location: ['Partida Mas de Valero s/n, 12400 Segorbe, Castellón, Espagne.', 'Découvrir la pépinière'],
      explore: ['Découvrez les oliviers, les palmiers, les yuccas et les autres groupes de plantes de la pépinière.', 'Découvrir nos spécialités'],
      contact: ['Le formulaire vous permet de préciser votre besoin et d’indiquer vos coordonnées.', 'Accéder au formulaire'],
      unknown: ['Je peux vous orienter vers les spécialités, les disponibilités, les devis et les visites. Essayez l’un de ces sujets.', 'Accéder au formulaire'],
    },
  },
}
