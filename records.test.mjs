import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("换料跨入后一实体包，实弹出晚于称重进入值守台。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.notEqual(records.events[0].material,records.events[3].material);
  assert.equal(records.events[5].late,true);
});
