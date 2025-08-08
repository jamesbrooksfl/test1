import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'outline'
}

export function Button({ variant = 'solid', className = '', ...props }: Props) {
  const base = 'inline-flex items-center justify-center rounded-xl border px-3 py-2 text-sm'
  const styles = variant === 'outline'
    ? 'bg-transparent'
    : 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
  return <button {...props} className={`${base} ${styles} ${className}`} />
}
