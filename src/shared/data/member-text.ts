import type { Member } from '../types/content'
import type { Locale } from '../prism-design/i18n/types'

export type MemberCardText = Pick<Member, 'name' | 'role' | 'projectRole' | 'bio'>

export function memberText(member: Member, locale: Locale): MemberCardText {
  return locale === 'en' ? (member.english ?? member) : member
}
