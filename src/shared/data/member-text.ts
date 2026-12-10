import type { Member } from '../types/content'

type MemberCardText = Pick<Member, 'name' | 'role' | 'projectRole' | 'bio'>

// English translations of the canonical member records, keyed by stable member ID.
const englishMemberText: Readonly<Record<string, MemberCardText | undefined>> = {
  'arman-gholamali': {
    name: 'Arman Gholamali',
    projectRole: 'Home page and UI design',
    role: 'Front-end developer | React.js specialist',
    bio: 'Front-end developer focused on building modern, responsive, user-friendly interfaces. Interested in developing web products with React.js, improving user experience, and implementing maintainable architectures.',
  },
  'armin-panahi': {
    name: 'Armin Panahi',
    projectRole: 'Team lead, team pages and resumes',
    role: 'Software engineer | Front-end developer',
    bio: 'Software engineer and web developer focused on building modern, scalable, optimized web applications. Interested in software architecture, clean code, user experience, open-source development, and educational content creation.',
  },
  'sam-ghorbani': {
    name: 'Sam Ghorbani',
    projectRole: 'Projects, search and testing',
    role: 'Software engineer | Full-stack developer',
    bio: 'Undergraduate computer science student at Amirkabir University of Technology and software developer at Amirkabir Science and Technology Park. Focused on front-end web development, with server-side development experience and an interest in data mining and machine learning.',
  },
  'amirhossein-feizi': {
    name: 'Amirhossein Feizi',
    projectRole: 'Blog and project deployment',
    role: 'Software engineer | Front-end developer',
    bio: 'Seventh-semester computer science student at Tehran Central University with an interest in front-end development. After starting a full-stack marketplace project and stopping before completion, I shifted my focus to front-end development. I began learning front-end development through a bootcamp, and my project experience includes a supermarket project and the final team project.',
  },
}

export function memberText(member: Member, english: boolean): MemberCardText {
  return english ? (englishMemberText[member.id] ?? member) : member
}

export function memberAvailabilityLabel(english: boolean): string {
  return english ? 'Available for collaboration' : 'آماده همکاری'
}
