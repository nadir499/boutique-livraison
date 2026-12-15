import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('BIENVENUE10 retire 10 %', () => {
    expect(appliquerCodePromo(100, 'BIENVENUE10')).toBe(90)
  })

  it('MOINS5 retire 5 €', () => {
    expect(appliquerCodePromo(50, 'MOINS5')).toBe(45)
  })

  it('MOINS5 ne descend jamais sous 0', () => {
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('refuse un code invalide', () => {
    expect(() => appliquerCodePromo(50, 'FAUX')).toThrow('Code promo invalide')
  })

  it('refuse un montant négatif', () => {
    expect(() => appliquerCodePromo(-1, 'MOINS5')).toThrow('Montant invalide')
  })

  it('refuse un montant non numérique', () => {
    expect(() => appliquerCodePromo('abc', 'MOINS5')).toThrow('Montant invalide')
  })
})
