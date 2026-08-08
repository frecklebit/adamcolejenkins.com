import { describe, it, expect } from 'vitest'
import { useGravatar } from '@/composables/useGravatar'

describe('useGravatar', () => {
  const { gravatarUrl } = useGravatar()

  it('builds a gravatar URL with the md5 hash and size', () => {
    // Known hash for this address (matches the original build output).
    expect(gravatarUrl('adamcole83@gmail.com', 400)).toBe(
      'https://www.gravatar.com/avatar/495f03ef562cbf94955fb90e9d3bcc5d?s=400',
    )
  })

  it('normalises case and whitespace before hashing', () => {
    expect(gravatarUrl('  ADAMCOLE83@GMAIL.COM  ', 220)).toBe(
      'https://www.gravatar.com/avatar/495f03ef562cbf94955fb90e9d3bcc5d?s=220',
    )
  })
})
