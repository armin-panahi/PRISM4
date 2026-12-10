import type { Project } from '../types/content'
import type { Locale } from '../prism-design/i18n/types'

export function projectText(project: Project, locale: Locale): { text: Project; locale: Locale } {
  const translation = locale === 'en' ? project.english : undefined
  return {
    text: translation ? { ...project, ...translation } : project,
    locale: translation ? 'en' : 'fa',
  }
}
