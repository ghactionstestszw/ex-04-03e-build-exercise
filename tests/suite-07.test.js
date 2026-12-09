const { sum } = require('../src/sum');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

describe('suite 7', () => {
  for (let i = 1; i <= 5; i++) {
    test(`case ${i}`, async () => {
      await sleep(1000);
      expect(sum(7, i)).toBe(7 + i);
    });
  }
});
