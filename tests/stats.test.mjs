import assert from 'node:assert/strict';
import { stats, durationBucket } from '../src/stats.js';

globalThis.window = {};
stats.event('Game', 'Start'); // no Matomo loaded: must not throw
window._paq = [];
stats.event('Game', 'Over', '30-45s', 31.6);
assert.deepEqual(window._paq[0], ['trackEvent', 'Game', 'Over', '30-45s', 32]);
assert.equal(durationBucket(5), '00-10s');
assert.equal(durationBucket(45), '45-60s');
assert.equal(durationBucket(500), '120s+');
stats.disable();
stats.event('Game', 'Start');
assert.equal(window._paq.length, 1, 'disabled: nothing sent');
console.log('stats ok');
