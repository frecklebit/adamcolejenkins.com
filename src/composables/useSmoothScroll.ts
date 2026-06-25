/**
 * Composable for smooth scrolling to sections
 */
export function useSmoothScroll() {
  /**
   * Scroll to a section by ID
   * @param sectionId - ID of the section element
   */
  const scrollToSection = (sectionId: string): void => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return {
    scrollToSection
  }
}
