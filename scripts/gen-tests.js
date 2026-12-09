const fs = require('fs');

fs.mkdirSync('tests', { recursive: true });
for (let f = 1; f <= 12; f++) {
  const body = `const { sum } = require('../src/sum');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

describe('suite ${f}', () => {
  for (let i = 1; i <= 5; i++) {
    test(\`case \${i}\`, async () => {
      await sleep(1000);
      expect(sum(${f}, i)).toBe(${f} + i);
    });
  }
});
`;
  fs.writeFileSync(`tests/suite-${String(f).padStart(2, '0')}.test.js`, body);
}
