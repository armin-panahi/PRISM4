import { describe, expect, it } from 'vitest';
import { validateContact } from './contactValidation';

describe('validateContact', () => {
  it('accepts a complete, valid message', () => {
    expect(
      validateContact({
        name: 'Nima',
        email: 'nima@example.com',
        message: 'Hello, we would like to review the demo.',
      }),
    ).toEqual({});
  });
  it('accepts Persian text', () => {
    expect(
      validateContact({
        name: 'نیما',
        email: 'nima@example.com',
        message: 'سلام، این یک پیام آزمایشی معتبر است.',
      }),
    ).toEqual({});
  });
  it('reports an error key per invalid field', () => {
    expect(validateContact({ name: ' ', email: 'nope', message: 'short' })).toEqual({
      name: 'nameRequired',
      email: 'emailInvalid',
      message: 'messageShort',
    });
    expect(
      validateContact({ name: 'A', email: '', message: 'long enough message' }),
    ).toEqual({ email: 'emailRequired' });
  });
});
