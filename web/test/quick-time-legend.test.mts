import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import * as constants from '../src/lib/constants.ts'

test('history and the monthly views explain the time saved by quick entry', async () => {
  assert.equal(Reflect.get(constants, 'QUICK_TIME_LEGEND'), '簡易入力では、ボタンに表示された時刻が記録されます。')
  for (const file of ['components/RecentList.tsx', 'components/MonthlyScreen.tsx', 'lib/MedPdfDocument.tsx']) {
    const source = await readFile(new URL('../src/' + file, import.meta.url), 'utf8')
    assert.match(source, />\{QUICK_TIME_LEGEND\}</, file)
  }
})
