// Trigger the browser print dialog (resume "print" button).
// Ported from the old jQuery bindPrint() in app.js.
export function usePrint() {
  const print = (): void => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print()
    }
  }
  return { print }
}
