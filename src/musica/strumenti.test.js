import { describe, expect, it } from 'vitest'
import { TRASPOSIZIONI } from './accordature.js'
import { trasponi } from './corde.js'
import { frequenza } from './note.js'
import { accordatureDi, STRUMENTI } from './strumenti.js'

// Solo gli id: bastano per capire quali accordature ci sono
function idDi(strumento) {
  return accordatureDi(strumento).map(({ id }) => id)
}

describe('accordatureDi', () => {
  it('non mostra le accordature della chitarra sul basso', () => {
    expect(idDi('chitarra')).toContain('openG')
    expect(idDi('basso')).not.toContain('openG')
  })

  it.each(STRUMENTI)('$nome ha anche la cromatica', ({ id }) => {
    expect(idDi(id)).toContain('cromatica')
  })
})

describe('STRUMENTI', () => {
  // Se l'id fosse sbagliato, l'app si bloccherebbe scegliendo lo strumento
  it.each(STRUMENTI)('l’accordatura predefinita di $nome esiste', ({ id, predefinita }) => {
    expect(idDi(id)).toContain(predefinita)
  })

  // Vale anche per le accordature aggiunte in futuro: una troppo grave non verrebbe mai sentita
  it.each(STRUMENTI)('il limite di $nome lascia passare tutte le sue corde', ({ id, hzMinimi }) => {
    const piuBassa = Math.min(...TRASPOSIZIONI.map(({ semitoni }) => semitoni))
    const note = accordatureDi(id).flatMap((una) => trasponi(una.note, piuBassa))
    note.forEach((nota) => expect(frequenza(nota)).toBeGreaterThan(hzMinimi))
  })
})
