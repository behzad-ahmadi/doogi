export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 42 42' width='42' height='42' aria-hidden='true'>
      <rect width='42' height='42' rx='14' fill='#e9efad' />
      <path d='M21 15c2-7 7-8 12-6-2 5-6 7-12 6Z' fill='#56813a' />
      <path d='M20 15c-5-7-11-3-12 3-5 8 2 17 10 16 2-1 4-1 6 0 9 0 14-9 10-17-2-5-8-7-14-2Z' fill='#a45b33' />
      <path d='M18 15c-4 4 1 6-1 10-2 4 0 7 3 9' fill='none' stroke='#713b2a' strokeWidth='1.3' strokeLinecap='round' />
      <circle cx='22' cy='23' r='1.2' fill='#2c241a' /><circle cx='28' cy='23' r='1.2' fill='#2c241a' />
      <path d='M23 27q2 3 4 0' fill='none' stroke='#2c241a' strokeWidth='1.1' strokeLinecap='round' />
    </svg>
  )
}
