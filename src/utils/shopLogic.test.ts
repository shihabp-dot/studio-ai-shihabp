import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeUaeDigits,
  toTelHref,
  toWhatsAppHref,
  resolveAssetUrl,
  filterParts,
  getNextIndex,
  getPrevIndex,
  resolveSwipeAction,
} from './shopLogic';
import { PART_CATEGORIES } from '../data/shopData';

test('normalizeUaeDigits handles local mobile, bare 9-digit mobile, landline, and +971', () => {
  assert.equal(normalizeUaeDigits('0521483700'), '971521483700');
  assert.equal(normalizeUaeDigits('589371182'), '971589371182');
  assert.equal(normalizeUaeDigits('56 374 0709'), '971563740709');
  assert.equal(normalizeUaeDigits('+971529092126'), '971529092126');
  assert.equal(normalizeUaeDigits('025554809'), '97125554809');
});

test('toTelHref and toWhatsAppHref produce valid dial and WhatsApp links', () => {
  assert.equal(toTelHref('0521483700'), 'tel:+971521483700');
  assert.equal(
    toWhatsAppHref('55 790 6713', 'Hello Br.1'),
    'https://wa.me/971557906713?text=Hello%20Br.1'
  );
  assert.equal(toTelHref(''), '#');
});

test('resolveAssetUrl builds safe relative URLs for GitHub Pages and localhost', () => {
  assert.equal(
    resolveAssetUrl('/assets/aistudio/bgm.mp3', './'),
    './assets/aistudio/bgm.mp3'
  );
  assert.equal(
    resolveAssetUrl('assets/aistudio/bgm.mp3', '/my-shop/'),
    '/my-shop/assets/aistudio/bgm.mp3'
  );
});

test('filterParts filters accurately by category, brand search, and empty queries', () => {
  assert.equal(
    filterParts(PART_CATEGORIES, { category: 'all', vehicle: 'all', query: '' }).length,
    6
  );

  const rocky = filterParts(PART_CATEGORIES, {
    category: 'all',
    vehicle: 'all',
    query: 'rocky',
  });
  assert.equal(rocky.length, 1);
  assert.equal(rocky[0].id, 'engine');

  const kyb = filterParts(PART_CATEGORIES, {
    category: 'all',
    vehicle: 'Toyota',
    query: 'kyb',
  });
  assert.equal(kyb.length, 1);
  assert.equal(kyb[0].id, 'shocks');

  const none = filterParts(PART_CATEGORIES, {
    category: 'brakes',
    vehicle: 'all',
    query: 'castrol',
  });
  assert.equal(none.length, 0);
});

test('carousel index helpers wrap cleanly in both directions', () => {
  assert.equal(getNextIndex(5, 6), 0);
  assert.equal(getNextIndex(2, 6), 3);
  assert.equal(getPrevIndex(0, 6), 5);
  assert.equal(getPrevIndex(2, 6), 1);
  assert.equal(getNextIndex(0, 0), 0);
});

test('resolveSwipeAction distinguishes left, right, and short drags', () => {
  assert.equal(resolveSwipeAction(200, 120), 'next');
  assert.equal(resolveSwipeAction(120, 200), 'prev');
  assert.equal(resolveSwipeAction(150, 165), null);
});
