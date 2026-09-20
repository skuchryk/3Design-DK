const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getState, start, end } = require('../js/promotions.js');

test('offer starts at midnight in Poland, not the visitor timezone', () => {
  assert.equal(start, Date.parse('2026-09-19T22:00:00Z'));
  assert.equal(getState(start - 1).active, false);
  assert.equal(getState(start).active, true);
  assert.equal(getState(start).price, 14.5);
});
test('last second of October 20 is discounted', () => {
  assert.deepEqual(getState(Date.parse('2026-10-20T23:59:59+02:00')), {
    active: true, price: 14.5, days: 0, hours: 0, minutes: 0, seconds: 1
  });
});
test('October 21 midnight ends the offer in every timezone', () => {
  assert.equal(end, Date.parse('2026-10-20T22:00:00Z'));
  for (const date of ['2026-10-21T00:00:00+02:00','2026-10-20T15:00:00-07:00','2026-10-21T07:00:00+09:00']) {
    assert.deepEqual(getState(Date.parse(date)), { active:false, price:29, days:0, hours:0, minutes:0, seconds:0 });
  }
});
test('countdown splits days, hours, minutes and seconds without rounding up days', () => {
  const s = getState(end - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
  assert.deepEqual(s, {active:true, price:14.5, days:2, hours:3, minutes:4, seconds:5});
});
test('future visits and invalid clocks never display a negative countdown or discount', () => {
  for (const now of [end + 365 * 86400000, NaN, Infinity]) {
    assert.deepEqual(getState(now), {active:false, price:29, days:0, hours:0, minutes:0, seconds:0});
  }
});

test('all three licenses get exactly 50 percent off during early access', () => {
  const now = Date.parse('2026-09-20T12:00:00+02:00');
  for (const [tier, expected] of [['individual',14.5],['team',49.5],['studio',124.5]]) {
    assert.equal(getState(now, tier).price, expected, tier);
  }
});
test('each tier returns to its own regular price before and after the promotion', () => {
  for (const now of [start - 1, end, end + 86400000]) {
    for (const [tier, expected] of [['individual',29],['team',99],['studio',249]]) {
      assert.equal(getState(now, tier).active, false);
      assert.equal(getState(now, tier).price, expected, tier);
    }
  }
});
test('invalid tier identifiers cannot silently receive Individual prices', () => {
  assert.throws(() => getState(start, 'stduio'), RangeError);
});
