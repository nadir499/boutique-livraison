import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

describe('verifierStock', () => {
  it('renvoie true si la quantité est disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 3)).toBe(true)
  })

  it('renvoie true pour exactement la quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })

  it('renvoie false si la quantité dépasse le stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
  })

  it('renvoie false pour un produit à 0 en stock', () => {
    expect(verifierStock(stock, 'MUG-02', 1)).toBe(false)
  })

  it('refuse une référence absente du stock', () => {
    expect(() => verifierStock(stock, 'XXX', 1)).toThrow('Produit inconnu')
  })

  it('refuse une quantité nulle', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 0)).toThrow('Quantité invalide')
  })

  it('refuse une quantité négative', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', -2)).toThrow('Quantité invalide')
  })

  it('refuse une quantité décimale', () => {
    expect(() => verifierStock(stock, 'TSHIRT-01', 1.5)).toThrow('Quantité invalide')
  })
})
