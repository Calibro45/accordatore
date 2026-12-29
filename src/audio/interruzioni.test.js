import { beforeEach, describe, expect, it, vi } from 'vitest'
import { osservaInterruzioni } from './interruzioni.js'

// Oggetti finti al posto di quelli del browser. EventTarget è la classe che sa ricevere eventi:
// esiste anche in Node, quindi possiamo simulare una telefonata senza un telefono.
let pagina, contesto, traccia, seInterrotto, smetti

beforeEach(() => {
  pagina = Object.assign(new EventTarget(), { hidden: false })
  contesto = Object.assign(new EventTarget(), { state: 'running' })
  traccia = new EventTarget()
  seInterrotto = vi.fn() // una funzione finta che ricorda quante volte è stata chiamata
  smetti = osservaInterruzioni({ pagina, contesto, traccia }, seInterrotto)
})

function cambiaPagina(hidden) {
  pagina.hidden = hidden
  pagina.dispatchEvent(new Event('visibilitychange'))
}

function cambiaContesto(state) {
  contesto.state = state
  contesto.dispatchEvent(new Event('statechange'))
}

describe('osservaInterruzioni', () => {
  it('non avvisa se non succede nulla', () => {
    expect(seInterrotto).not.toHaveBeenCalled()
  })

  it('avvisa quando la pagina va in secondo piano', () => {
    cambiaPagina(true)
    expect(seInterrotto).toHaveBeenCalledTimes(1)
  })

  it('non avvisa quando la pagina torna visibile', () => {
    cambiaPagina(false)
    expect(seInterrotto).not.toHaveBeenCalled()
  })

  it.each(['interrupted', 'suspended'])('avvisa se il contesto audio diventa "%s"', (state) => {
    cambiaContesto(state)
    expect(seInterrotto).toHaveBeenCalledTimes(1)
  })

  it('non avvisa se il contesto audio è attivo', () => {
    cambiaContesto('running')
    expect(seInterrotto).not.toHaveBeenCalled()
  })

  it('avvisa quando il sistema silenzia il microfono', () => {
    traccia.dispatchEvent(new Event('mute'))
    expect(seInterrotto).toHaveBeenCalledTimes(1)
  })

  it('non avvisa più dopo aver smesso di controllare', () => {
    smetti()
    cambiaPagina(true)
    cambiaContesto('interrupted')
    traccia.dispatchEvent(new Event('mute'))
    expect(seInterrotto).not.toHaveBeenCalled()
  })

  it('avvisa quando la pagina va in secondo piano, non avvisa quando torna visibile', () => {
    cambiaPagina(true)
    expect(seInterrotto).toHaveBeenCalledTimes(1)
    cambiaPagina(false)
    expect(seInterrotto).toHaveBeenCalledTimes(1)
  })
})
