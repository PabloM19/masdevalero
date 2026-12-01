import { useEffect } from 'react'

export function useScrollReveals() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue
        if (preference.matches && boundingClientRect.top > 48 && !target.contains(document.activeElement)) {
          target.classList.add('has-entered')
        }
        observer.unobserve(target)
      }
    }, { threshold: .08, rootMargin: '0px 0px -6% 0px' })
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}
