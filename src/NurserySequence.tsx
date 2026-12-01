import { useEffect, useRef, useState } from 'react'
import type { Copy } from './content/types'
import { nurseryPhotos, nurseryScenes, responsivePhoto, type NurseryScene } from './media'

const stickyQuery = '(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)'

export function NurserySequence({ scenes }: { scenes: Copy['nursery']['scenes'] }) {
  const [{ active, previous }, setScene] = useState<{ active: NurseryScene; previous?: NurseryScene }>({ active: 'cultivo' })
  const chapters = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia(stickyQuery)
    let frame = 0
    function update() {
      frame = 0
      if (!desktop.matches || !chapters.current) return
      const middle = window.innerHeight * .5
      const chapter = Array.from(chapters.current.children).find((item) => item.getBoundingClientRect().bottom > middle)
      const next = (chapter?.getAttribute('data-scene') ?? 'preparacion') as NurseryScene
      setScene((current) => current.active === next ? current : { active: next, previous: current.active })
    }
    function scheduleUpdate() {
      if (desktop.matches && !frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    desktop.addEventListener('change', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      desktop.removeEventListener('change', scheduleUpdate)
    }
  }, [])

  return (
    <>
      <div className="nursery-gallery">
        {nurseryScenes.map((scene) => (
          <figure className={`nursery-scene nursery-scene--${scene}`} key={scene} data-reveal>
            <img
              {...responsivePhoto(nurseryPhotos[scene], scene === 'cultivo' ? '(max-width: 48rem) 89vw, 58vw' : '(max-width: 48rem) 43vw, 36vw', scenes[scene].alt)}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{scenes[scene].title}</figcaption>
          </figure>
        ))}
      </div>
      <div className="nursery-sequence">
        <div className="nursery-stage" data-reveal>
          <div className="nursery-stage-photos" data-changing={previous !== undefined}>
            {nurseryScenes.map((scene) => (
              <img
                key={scene}
                className={scene === active ? 'is-active' : scene === previous ? 'is-outgoing' : undefined}
                aria-hidden={scene !== active}
                {...responsivePhoto(nurseryPhotos[scene], '58vw', scenes[scene].alt)}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
          <div className="nursery-stage-controls">
            {nurseryScenes.map((scene, index) => (
              <button
                key={scene}
                type="button"
                aria-pressed={active === scene}
                onClick={() => chapters.current?.children[index]?.scrollIntoView({ block: 'center', behavior: 'smooth' })}
              >
                {scenes[scene].title}
              </button>
            ))}
          </div>
        </div>
        <ol className="nursery-chapters" ref={chapters}>
          {nurseryScenes.map((scene) => (
            <li key={scene} data-scene={scene} className={scene === active ? 'is-active' : undefined}>
              <h3>{scenes[scene].title}</h3>
              <p>{scenes[scene].description}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
