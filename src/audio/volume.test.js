import { describe, expect, it } from 'vitest'
import { calcolaVolume } from './volume.js'

describe('calcolaVolume', () => {
  it('vale 0 nel silenzio', () => {
    expect(calcolaVolume([0, 0, 0, 0])).toBe(0)
  })

  it('non si annulla quando i campioni sono metà positivi e metà negativi', () => {
    expect(calcolaVolume([0.5, -0.5, 0.5, -0.5])).toBe(0.5)
  })
})
