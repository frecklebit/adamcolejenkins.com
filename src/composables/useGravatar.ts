import md5 from 'md5'

// Build a Gravatar avatar URL for an email at a given pixel size.
// Ported from the old Handlebars helper (src/helpers/gravatar.js).
export function useGravatar() {
  const gravatarUrl = (email: string, size: number): string => {
    const hash = md5(email.trim().toLowerCase())
    return `https://www.gravatar.com/avatar/${hash}?s=${size}`
  }
  return { gravatarUrl }
}
