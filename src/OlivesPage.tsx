import type { Copy } from './content/types'
import { catalogueCopy } from './content/catalogue'
import type { Language } from './content/types'
import { Arrow } from './controls'
import { familyPhotos, nurseryPhotos, oliveCultivationPhoto, responsivePhoto } from './media'
import type { SiteLinks } from './navigation'

export function OlivesPage({ copy, links, language }: { copy: Copy; links: SiteLinks; language: Language }) {
  const { olives } = copy

  return (
    <>
      <section className="olive-hero" aria-labelledby="titular">
        <div className="shell olive-hero-grid">
          <div className="olive-hero-copy">
            <p className="location">{copy.hero.place}</p>
            <h1 id="titular">{olives.title}</h1>
            <p className="olive-hero-intro">{olives.description}</p>
            <div className="olive-hero-actions">
              <a className="button button-primary" href={links.oliveAvailability}>{olives.action}<Arrow /></a>
              <a className="button button-outline" href={links.product('olea-europaea')}>{catalogueCopy[language].view}<Arrow /></a>
            </div>
          </div>
          <img
            {...responsivePhoto(familyPhotos.olivos, '(max-width: 48rem) 90vw, 48vw', copy.specialties.items.olivos.alt)}
            className="olive-hero-photo"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="olive-story" aria-labelledby="titulo-cultivo">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <h2 id="titulo-cultivo">{olives.storyTitle}</h2>
            <div className="section-heading-copy"><p>{olives.storyIntro}</p></div>
          </div>
          <div className="olive-scenes">
            <figure data-reveal>
              <img
                {...responsivePhoto(oliveCultivationPhoto, '(max-width: 48rem) 90vw, 52vw', olives.growing.alt)}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <h3>{olives.growing.title}</h3>
                <p>{olives.growing.description}</p>
              </figcaption>
            </figure>
            <figure data-reveal>
              <img
                {...responsivePhoto(nurseryPhotos.preparacion, '(max-width: 48rem) 90vw, 36vw', copy.nursery.scenes.preparacion.alt)}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <h3>{olives.preparing.title}</h3>
                <p>{olives.preparing.description}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="olive-guide" aria-labelledby="titulo-guia">
        <div className="shell olive-guide-grid">
          <div data-reveal>
            <h2 id="titulo-guia">{olives.guideTitle}</h2>
            <p>{olives.guideIntro}</p>
          </div>
          <dl data-reveal>
            {olives.guide.map(({ term, description }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
