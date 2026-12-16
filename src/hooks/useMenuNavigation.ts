import { useEffect, type RefObject } from 'react'
export function useMenuNavigation(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const onKeyDown = (event: KeyboardEvent) => {
      const links: HTMLAnchorElement[] = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href]'))
      const current = links.indexOf(document.activeElement as HTMLAnchorElement)
      if (current < 0 || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
      event.preventDefault()
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length
      links[next]?.focus()
    }
    root.addEventListener('keydown', onKeyDown)
    return () => root.removeEventListener('keydown', onKeyDown)
  }, [ref])
}
