const test = require('node:test');
const assert = require('node:assert/strict');
const createLoader = require('./load-typescript.cjs');
function at(iso) {
  class Clock extends Date { constructor(...args) { super(...(args.length ? args : [iso])); } static now() { return Date.parse(iso); } }
  return createLoader({ Date: Clock }).load('src/lib/schedule.ts');
}
test('client-confirmed ranges participate in live class detection', () => {
  const s = at('2026-10-26T11:30:00Z'); // Monday 6:30 AM Central
  assert.equal(s.getCurrentClass().classSlot.title, 'Adults NoGi');
  assert.equal(s.isClassActive(1, '06:00 – 07:00'), true);
});
test('a listed start without an end never becomes an invented live session', () => {
  const s = at('2026-10-26T21:50:00Z'); // Monday 4:50 PM Central
  assert.equal(s.isClassActive(1, '16:45'), false);
  assert.equal(s.getCurrentClass(), null);
});
test('all-levels Muay Thai runs Monday and Wednesday evenings alongside BJJ', () => {
  const s = at('2027-01-05T01:00:00Z'); // Monday, 7 PM Central
  assert.equal(s.muayThaiDays, 'Mondays & Wednesdays');
  assert.equal(s.muayThaiHours, '6:45 PM – 7:45 PM');
  assert.equal(s.getCurrentClasses().map(item => item.classSlot.title).join(','), 'Adults Gi,Muay Thai');
  const days = s.schedule.filter(day => day.classes.some(slot => slot.title === 'Muay Thai' && slot.time === '18:45 – 19:45'));
  assert.equal(days.map(day => day.day).join(','), 'MON,WED');
  assert.equal(s.schedule.some(day => day.classes.some(slot => slot.title === 'Striking')), false);
  assert.equal(s.isClassActive(1, '18:45 – 19:45'), true);
  assert.equal(s.isClassActive(1, '18:30 – 20:00'), true);
  assert.equal(at('2027-01-07T00:45:00Z').isClassActive(3, '18:45 – 19:45'), true);
  assert.equal(at('2027-01-07T01:45:00Z').isClassActive(3, '18:45 – 19:45'), false);
});
