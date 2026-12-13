import { describe, expect, test } from 'rstack/test';

import { SymbolArt } from '../index';
import { Sound } from '../types/Sound';

import type { SymbolArtData } from '../types/SymbolArtData';

/** Build minimal Symbol Art data with the given sound ID. */
const createData = (sound: number): SymbolArtData => ({
  authorId: 12_345,
  name: 'Test',
  size: { width: 192, height: 96 },
  sound,
  layers: [
    {
      symbol: 2,
      isVisible: true,
      position: {
        topLeft: { x: 10, y: 10 },
        bottomLeft: { x: 10, y: 50 },
        topRight: { x: 50, y: 10 },
        bottomRight: { x: 50, y: 50 }
      },
      a: 7,
      r: 63,
      g: 20,
      b: 10,
      x: 0,
      y: 0,
      z: 0
    }
  ]
});

/** Write JSON to a .sar buffer and parse it back. */
const roundTrip = (data: SymbolArtData): SymbolArtData => {
  const writer = new SymbolArt();
  writer.json = data;
  const reader = new SymbolArt();
  reader.data = writer.data;
  return reader.json;
};

describe('SymbolArt', () => {
  describe('sound', () => {
    test.each(Object.entries(Sound))('should round-trip sound %s (%i)', (_name, id) => {
      expect(roundTrip(createData(id)).sound).toBe(id);
    });

    test('should fall back to None for an unknown sound ID', () => {
      expect(roundTrip(createData(99)).sound).toBe(Sound.None);
    });
  });
});
