import { test } from 'node:test';
import assert from 'node:assert/strict';
import { concreteSlab, paint, tile, drywall, flooring, bulkMaterial, roofing, fence } from '../src/index.js';

test('concreteSlab: 10x10 ft, 4 in, no waste', () => {
  const r = concreteSlab({ length: 10, width: 10, thicknessIn: 4, wastePct: 0 });
  assert.equal(r.cubicFeet, 33.33);
  assert.equal(r.cubicYards, 1.23);
  assert.equal(r.bags, 56);
});

test('concreteSlab rejects bad bag size and negative input', () => {
  assert.throws(() => concreteSlab({ length: 1, width: 1, thicknessIn: 4, bagLb: 50 }), RangeError);
  assert.throws(() => concreteSlab({ length: -1, width: 1, thicknessIn: 4 }), TypeError);
});

test('paint: 12x12 room, 8 ft walls, 1 door, 1 window, 2 coats', () => {
  const r = paint({ perimeter: 48, height: 8, doors: 1, windows: 1 });
  assert.equal(r.paintableSqFt, 348);
  assert.equal(r.gallonsToBuy, 2);
});

test('tile: 100 sq ft with 12x12 tiles, 10% waste', () => {
  assert.deepEqual(tile({ areaSqFt: 100, tileWidthIn: 12, tileLengthIn: 12, tilesPerBox: 15 }), { tiles: 110, boxes: 8 });
});

test('drywall: 48 ft perimeter, 8 ft walls, 4x8 sheets', () => {
  assert.equal(drywall({ perimeter: 48, height: 8 }).sheets, 14);
});

test('flooring: 200 sq ft, 20 sq ft boxes', () => {
  assert.equal(flooring({ areaSqFt: 200, sqFtPerBox: 20 }).boxes, 11);
});

test('bulkMaterial: 100 sq ft at 3 in', () => {
  const r = bulkMaterial({ areaSqFt: 100, depthIn: 3 });
  assert.equal(r.cubicFeet, 25);
  assert.equal(r.bags, 13);
});

test('roofing: flat roof has pitch factor 1', () => {
  const r = roofing({ footprintSqFt: 1000, pitch: 0, wastePct: 0 });
  assert.equal(r.pitchFactor, 1);
  assert.equal(r.squares, 10);
  assert.equal(r.bundles, 30);
});

test('roofing: 6/12 pitch', () => {
  assert.equal(roofing({ footprintSqFt: 1000, pitch: 6, wastePct: 0 }).pitchFactor, 1.118);
});

test('fence: 80 ft, 8 ft spacing', () => {
  assert.deepEqual(fence({ lengthFt: 80 }), { posts: 11, pickets: 175, rails: 20 });
});
