export function SocialIcon({ kind }: { kind: 'github' | 'linkedin' | 'email' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === 'github' ? (
        <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.9c.1-1.1-.4-1.8-.9-2.2 3-.3 6.2-1.5 6.2-6.8 0-1.5-.5-2.7-1.4-3.7.1-.4.6-1.8-.1-3.6 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-6.9 0C5.5 1.4 4.3 1.8 4.3 1.8c-.7 1.8-.2 3.2-.1 3.6C3.3 6.4 2.8 7.6 2.8 9.1c0 5.3 3.2 6.5 6.2 6.8-.4.4-.9 1.1-.9 2.2V22" />
      ) : kind === 'email' ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      ) : (
        <>
          <rect x="3" y="9" width="4" height="12" rx="1" />
          <circle cx="5" cy="4" r="2" />
          <path d="M11 21V9h4v2c1-3 6-3 6 2v8h-4v-7c0-2-2-2-2 0v7z" />
        </>
      )}
    </svg>
  )
}

export function LiveIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
    </svg>
  )
}
