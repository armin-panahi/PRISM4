import type { Locale } from './types'

const enDate = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' })
const faDate = new Intl.DateTimeFormat('fa-IR', {
  calendar: 'persian',
  numberingSystem: 'arabext',
  dateStyle: 'long',
  timeZone: 'UTC',
})
const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const toPersianDigits = (text: string) =>
  text.replace(/\d/g, (digit) => PERSIAN_DIGITS.charAt(Number(digit)))

export function toJalali(
  gy: number,
  gm: number,
  gd: number,
): [year: number, month: number, day: number] {
  const cumulative = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]
  const gy2 = gm > 2 ? gy + 1 : gy
  let days =
    355666 +
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) +
    gd +
    (cumulative[gm - 1] ?? 0)
  let jy = -1595 + 33 * Math.floor(days / 12053)
  days %= 12053
  jy += 4 * Math.floor(days / 1461)
  days %= 1461
  if (days > 365) {
    jy += Math.floor((days - 1) / 365)
    days = (days - 1) % 365
  }
  const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30)
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30)
  return [jy, jm, jd]
}

export function fmt(template: string, params: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match,
  )
}

export function formatNumber(value: number, locale: Locale, minDigits = 1): string {
  const text = String(Math.trunc(value)).padStart(minDigits, '0')
  return locale === 'fa' ? toPersianDigits(text) : text
}

export function formatDate(iso: string, locale: Locale): string {
  return (locale === 'en' ? enDate : faDate).format(new Date(iso))
}

export function formatYear(date: Date, locale: Locale): string {
  if (locale === 'en') return String(date.getFullYear())
  return toPersianDigits(
    String(toJalali(date.getFullYear(), date.getMonth() + 1, date.getDate())[0]),
  )
}
