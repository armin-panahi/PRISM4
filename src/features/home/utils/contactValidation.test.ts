import { describe, expect, it } from 'vitest'
import { validateContact } from './contactValidation'

describe('validateContact', () => {
  it('accepts a complete, valid message', () => {
    expect(
      validateContact({
        name: 'Nima',
        email: 'nima@example.com',
        subject: 'Project inquiry',
        message: 'Hello, we would like to discuss a frontend collaboration.',
      }),
    ).toEqual({})
  })

  it('accepts Persian text', () => {
    expect(
      validateContact({
        name: 'نیما',
        email: 'nima@example.com',
        subject: 'همکاری فنی',
        message: 'سلام، این یک پیام معتبر برای بررسی همکاری است.',
      }),
    ).toEqual({})
  })

  it('reports an error key per invalid field', () => {
    expect(validateContact({ name: ' ', email: 'nope', subject: 'Hi', message: 'short' })).toEqual({
      name: 'nameRequired',
      email: 'emailInvalid',
      subject: 'subjectShort',
      message: 'messageShort',
    })
    expect(
      validateContact({ name: 'A', email: '', subject: '', message: 'long enough message' }),
    ).toEqual({
      email: 'emailRequired',
      subject: 'subjectRequired',
    })
  })
})
