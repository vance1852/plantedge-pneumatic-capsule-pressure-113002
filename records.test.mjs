import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("同一箱号的旧轮到站晚到，受理和阀实际转向不同。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.ok(records.events[2].at<records.events[3].at);
  assert.notEqual(records.events[4].run,records.events[5].run);
});
