import { MemberCard } from '../../../shared/components/MemberCard'
import { members } from '../../../shared/data/members'
import { useEnglish } from '../../../shared/layouts/language'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import styles from './TeamPage.module.css'

export function TeamPage() {
  const english = useEnglish()
  const priorityMember = members.find((member) => member.avatar)

  return (
    <section className={styles.page} data-page="team" aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{english ? 'Meet our team' : 'با تیم ما آشنا شوید'}</p>
          <h1 id="page-title" tabIndex={-1} data-document-title={english ? 'Team | PRISM4' : 'اعضا | PRISM4'}>
            {english ? (
              <>
                A talented team of <br />
                <span>developers</span> and <span>designers</span>.
              </>
            ) : (
              <>
                تیمی با استعداد از <br />
                <span>توسعه دهندگان</span> و <span>طراحان</span>.
              </>
            )}
          </h1>
        </div>
        <div className="prism-design">
          <Button to="/projects" variant="secondary" size="sm" withArrow>
            {english ? 'View team projects' : 'مشاهده پروژه های تیم'}
          </Button>
        </div>
      </header>
      {members.length > 0 ? (
        <ul id="team-members" className={styles.grid} aria-label={english ? 'PRISM4 team members' : 'اعضای تیم PRISM4'}>
          {members.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} priorityImage={member === priorityMember} stretchLink />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{english ? 'Team member information has not been added yet.' : 'اطلاعات اعضای تیم هنوز اضافه نشده است.'}</p>
      )}
    </section>
  )
}
