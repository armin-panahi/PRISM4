import { Link } from 'react-router'
import { MemberCard } from '../../../shared/components/MemberCard'
import { members } from '../../../shared/data/members'
import styles from './TeamPage.module.css'

export function TeamPage() {
  return (
    <section className={styles.page} aria-labelledby="page-title" dir="rtl">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>با تیم ما آشنا شوید</p>
          <h1 id="page-title" tabIndex={-1} data-document-title="اعضا | PRISM4">
            تیمی با استعداد از <br />
            <span>توسعه دهندگان</span> و <span>طراحان</span>.
          </h1>
        </div>
        <Link className={styles.teamLink} to="/projects">
          مشاهده پروژه های تیم <span aria-hidden="true">←</span>
        </Link>
      </header>
      {members.length > 0 ? (
        <ul
          id="team-members"
          className={styles.grid}
          aria-label="اعضای تیم PRISM4"
        >
          {members.map((member) => (
            <li key={member.id}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>اطلاعات اعضای تیم هنوز اضافه نشده است.</p>
      )}
    </section>
  )
}
