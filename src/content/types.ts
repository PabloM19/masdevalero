import type { Activity, Channel, ErrorCode, Field, Profile, Reason, Step } from '../inquiryModel'
import type { Family, NurseryScene } from '../media'

export const languages = ['es', 'en', 'fr'] as const
export type Language = (typeof languages)[number]

type Item = { name: string; description: string; action: string; alt: string }

export type Copy = {
  title: string
  description: string
  nav: {
    skip: string
    main: string
    home: string
    menu: string
    specialties: string
    nursery: string
    catalogue: string
    contact: string
    language: string
  }
  hero: {
    location: string
    place: string
    title: [string, string, string]
    audience: string
    action: string
    explore: string
    alt: string
  }
  specialties: {
    title: string
    group: string
    seeOlives: string
    items: Record<Family, Item>
  }
  nursery: {
    title: string
    description: string
    action: string
    scenes: Record<NurseryScene, { title: string; alt: string; description: string }>
  }
  inquiry: {
    title: string
    description: string
    demo: string
    step: (current: Step) => string
    steps: Record<Step, string>
    fields: Record<Field, string>
    profiles: Record<Profile, string>
    activities: Record<Activity, string>
    reasons: Record<Reason, string>
    channels: Record<Channel, string>
    undecided: string
    select: string
    privateNote: string
    familiesHint: string
    destinationHint: string
    destinationVisitHint: string
    descriptionHints: Record<Reason, string>
    defaultDescriptionHint: string
    errors: Record<ErrorCode, string>
    previous: string
    next: string
    simulate: string
    review: string
    editProfile: string
    editNeed: string
    confirmed: string
    simulationResult: string
    visitResult: string
    confirmationTitle: string
    confirmationBody: string
    previewEmail: string
    emailStatus: string
    subject: string
    emailSubject: string
    recipient: string
    emailGreeting: (name: string) => string
    emailIntro: (reason: string) => string
    emailFollowup: string
    restart: string
    backHome: string
    helpTitle: string
    help: ReadonlyArray<{ question: string; answer: string }>
  }
  footer: {
    status: string
    explore: string
    country: string
    top: string
  }
  olives: {
    title: string
    metaTitle: string
    description: string
    action: string
    storyTitle: string
    storyIntro: string
    growing: { title: string; description: string; alt: string }
    preparing: { title: string; description: string }
    guideTitle: string
    guideIntro: string
    guide: ReadonlyArray<{ term: string; description: string }>
    closingTitle: string
  }
}
