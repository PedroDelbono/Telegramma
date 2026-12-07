// Animação de "aparecer ao rolar" aplicada automaticamente aos blocos das páginas.
// Basta incluir o seletor abaixo para que um novo elemento passe a ser animado.

const SELECTORS = [
  '.section .eyebrow',
  '.section h2',
  '.section-heading > p',
  '.reading-copy > *',
  '.intro-copy > *',
  '.split-callout > p',
  '.layout-lead',
  '.solution-card',
  '.application-card',
  '.value-item',
  '.reason-item',
  '.about-value',
  '.about-activity',
  '.about-photo',
  '.product-list-item',
  '.steps-grid article',
  '.steps-note',
  '.pest-card',
  '.highlight-note',
  '.advantage-item',
  '.label-actions',
  '.section-actions',
  '.audience-list li',
  '.reference-note',
  '.section .fine-print',
  '.infographic-frame',
  '.contact-details > div',
  '.contact-form',
  '.contact-banner-content',
  '.contact-banner-stacked > *',
].join(',')

let observer

export function setupReveal(root = document) {
  if (observer) observer.disconnect()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Ignora elementos que já estão dentro de outro bloco animado (evita animação dupla).
  const elements = [...root.querySelectorAll(SELECTORS)].filter(
    (el) => !el.parentElement?.closest(SELECTORS),
  )

  if (reduceMotion || !('IntersectionObserver' in window)) {
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  )

  elements.forEach((el) => {
    // Escalonamento entre irmãos (cards, itens de lista) para um efeito em cascata.
    const siblings = el.parentElement ? [...el.parentElement.children] : []
    const index = Math.min(siblings.indexOf(el), 6)
    el.style.setProperty('--reveal-delay', `${Math.max(index, 0) * 80}ms`)
    el.classList.add('reveal')
    observer.observe(el)
  })
}
