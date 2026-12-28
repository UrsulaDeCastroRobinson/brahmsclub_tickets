const assert = require("node:assert/strict");
const { isPastConcert } = require("../lib/schedule-date");

const concert = new Date(2027, 2, 28);

assert.equal(isPastConcert(concert, new Date("2027-03-27T23:59:00Z")), false);
assert.equal(isPastConcert(concert, new Date("2027-03-28T12:00:00Z")), false);
assert.equal(isPastConcert(concert, new Date("2027-03-28T22:59:00Z")), false);
assert.equal(isPastConcert(concert, new Date("2027-03-28T23:00:00Z")), true);
assert.equal(isPastConcert(new Date(2027, 0, 1), new Date("2026-12-31T23:59:00Z")), false);
assert.equal(isPastConcert(new Date(2026, 11, 31), new Date("2027-01-01T00:00:00Z")), true);

console.log("Schedule date tests passed.");
