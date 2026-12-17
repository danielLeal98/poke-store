import { describe, it, expect, vi } from 'vitest';
import {
  WISHLIST_KEY,
  toWishlistItem,
  sanitizeWishlist,
  parseWishlist,
  readWishlist,
  writeWishlist,
} from './wishlistStorage';
import { pikachu, charmander } from '../../test/fixtures';
import { fallbackPokemonSrc } from '../../shared/constants/pokemonTypes';

describe('parseWishlist (C11)', () => {
  it.each(['{oops', '{"a":1}', '"str"', null, '[{"id":"x"}]'])(
    'retorna [] para %s',
    (raw) => {
      expect(parseWishlist(raw)).toEqual([]);
    }
  );

  it('mantém só os itens válidos em lista mista', () => {
    const raw = JSON.stringify([toWishlistItem(pikachu), { id: 'x' }, 5, null]);
    expect(parseWishlist(raw)).toEqual([toWishlistItem(pikachu)]);
  });

  it('troca imagem fora do prefixo permitido por fallback', () => {
    const raw = JSON.stringify([
      { ...toWishlistItem(pikachu), image: 'javascript:alert(1)', sprite: 'data:x' },
    ]);
    const [item] = parseWishlist(raw);
    expect(item.image).toBe(fallbackPokemonSrc);
    expect(item.sprite).toBeNull();
  });

  it('rejeita preço inválido', () => {
    const raw = JSON.stringify([
      { ...toWishlistItem(pikachu), price: -1 },
      { ...toWishlistItem(charmander), price: 'x' },
    ]);
    expect(parseWishlist(raw)).toEqual([]);
  });

  it('trunca em 500 itens', () => {
    const many = Array.from({ length: 600 }, (_, i) => ({
      ...toWishlistItem(pikachu),
      id: String(i + 1),
    }));
    expect(sanitizeWishlist(many)).toHaveLength(500);
  });
});

describe('sanitizeWishlist / toWishlistItem (C10)', () => {
  it('deduplica id 25 e "25"', () => {
    const result = sanitizeWishlist([
      { ...toWishlistItem(pikachu), id: 25 },
      toWishlistItem(pikachu),
    ]);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('25');
  });

  it('toWishlistItem mantém só 5 campos', () => {
    const item = toWishlistItem({ ...pikachu, quantity: 3, stats: {}, extra: 1 });
    expect(Object.keys(item).sort()).toEqual(
      ['id', 'image', 'name', 'price', 'sprite'].sort()
    );
  });

  it('retorna [] para não-array', () => {
    expect(sanitizeWishlist({})).toEqual([]);
  });
});

describe('I/O de storage (C12)', () => {
  it('writeWishlist retorna false sem lançar com QuotaExceeded', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    expect(writeWishlist([toWishlistItem(pikachu)])).toBe(false);
  });

  it('writeWishlist retorna true e grava', () => {
    expect(writeWishlist([toWishlistItem(pikachu)])).toBe(true);
    expect(JSON.parse(localStorage.getItem(WISHLIST_KEY))).toHaveLength(1);
  });

  it('readWishlist retorna [] se acesso ao localStorage lança', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    expect(readWishlist()).toEqual([]);
  });

  it('readWishlist lê o valor salvo', () => {
    writeWishlist([toWishlistItem(pikachu)]);
    expect(readWishlist()).toEqual([toWishlistItem(pikachu)]);
  });
});
