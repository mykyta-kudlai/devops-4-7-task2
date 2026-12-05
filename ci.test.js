const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('workflow uploads the build log', () => {
  const workflow = fs.readFileSync('.github/workflows/ci.yml', 'utf8');
  assert.match(workflow, /uses: actions\/upload-artifact@/);
  assert.match(workflow, /path: build\.log\s*$/m);
});
