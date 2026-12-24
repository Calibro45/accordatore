import { describe, expect, it } from 'vitest'
import { messaggioErrore } from './erroriMicrofono.js'

describe('messaggioErrore', () => {
  // it.each ripete lo stesso test per ogni riga: [nome dell'errore, parola attesa]
  it.each([
    ['NotAllowedError', 'Permesso negato'],
    ['NotFoundError', 'Nessun microfono'],
    ['NotReadableError', 'non risponde'],
    ['BrowserNonCompatibile', 'browser'],
  ])('spiega %s', (name, testoAtteso) => {
    expect(messaggioErrore({ name })).toContain(testoAtteso)
  })

  it('usa un messaggio generico per gli errori sconosciuti', () => {
    const generico = messaggioErrore({ name: 'ErroreMaiVisto' })

    expect(generico).toContain('Non riesco ad aprire il microfono')
    expect(messaggioErrore(undefined)).toBe(generico)
  })
})
