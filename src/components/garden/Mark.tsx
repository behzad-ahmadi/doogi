export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 40 40' width='36' height='36' aria-hidden='true'>
      <rect x='1' y='1' width='38' height='38' rx='4' fill='#ead8b7' stroke='#bba78b' />
      <path d='M9 23c-3-4 0-10 5-11 2-4 7-4 10-2 6-1 9 4 8 8 3 5-1 10-5 11-3 3-8 4-11 1-4 1-7-3-7-7Z' fill='#c78050' stroke='#693d2d' strokeWidth='1.5' />
      <path d='M19 10c-5 5 1 7-2 11-2 4 5 5 3 10m-7-16c-2 3 1 5-1 8m12-10c-3 3 1 6-2 9m7-6c-3 3-1 6-4 10' stroke='#693d2d' strokeWidth='1.4' strokeLinecap='round' fill='none' />
    </svg>
  )
}
