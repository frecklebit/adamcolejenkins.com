import md5 from 'md5'

/**
 * Composable for generating Gravatar URLs
 */
export function useGravatar() {
  /**
   * Generate a Gravatar URL from an email address
   * @param email - Email address
   * @param size - Image size in pixels (default: 200)
   * @returns Gravatar URL
   */
  const getGravatarUrl = (email: string, size: number = 200): string => {
    const hash = md5(email.trim().toLowerCase())
    return `https://www.gravatar.com/avatar/${hash}?s=${size}`
  }

  return {
    getGravatarUrl
  }
}
