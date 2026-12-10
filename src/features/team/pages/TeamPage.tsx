import { MemberCard } from '../../../shared/components/MemberCard'
import { members } from '../../../shared/data/members'
import { useDictionary } from '../../../shared/layouts/language'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import styles from './TeamPage.module.css'

export function TeamPage() {
  const { t, locale } = useDictionary()
  const copy = t.pageUi
  const english = locale === 'en'
  const priorityMember = members.find((member) => member.avatar)

  return (
    <section className={styles.page} data-page="team" aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{copy.teamEyebrow}</p>
          <h1 id="page-title" tabIndex={-1} data-document-title={copy.teamTitle}>
            {
              <>
                {copy.teamHeadingLead} <br />
                <span>{copy.teamHeadingFirst}</span> {copy.headingAnd} <span>{copy.teamHeadingSecond}</span>.
              </>
            }
          </h1>
        </div>
        <div className="prism-design">
          <Button to="/projects" variant="secondary" size="sm" withArrow>
            {copy.teamProjects}
          </Button>
        </div>
      </header>
      {members.length > 0 ? (
        <ul id="team-members" className={styles.grid} aria-label={copy.teamMembers}>
          {members.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} priorityImage={member === priorityMember} stretchLink />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{copy.teamEmpty}</p>
      )}
    </section>
  )
}
