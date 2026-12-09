const { sum } = require('../src/sum');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

describe('suite 9', () => {
  for (let i = 1; i <= 5; i++) {
    test(`case ${i}`, async () => {
      await sleep(1000);
      expect(sum(9, i)).toBe(9 + i);
    });
  }
});
