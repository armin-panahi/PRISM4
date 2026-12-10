import { expect, test } from 'vitest'
import { dictionaries } from './index'

function shape(value: unknown, prefix = ''): Record<string, string[]> {
  if (typeof value === 'string')
    return { [prefix]: [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? '').sort() }
  if (Array.isArray(value))
    return Object.assign({}, ...value.map((item, index) => shape(item, prefix + '.' + index)))
  if (value && typeof value === 'object')
    return Object.assign(
      {},
      ...Object.entries(value).map(([key, item]) => shape(item, prefix + '.' + key)),
    )
  return {}
}

test('both dictionaries expose the same keys and interpolation placeholders', () => {
  expect(shape(dictionaries.fa)).toEqual(shape(dictionaries.en))
})
