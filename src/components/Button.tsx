import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
}

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-lg font-medium py-2.5 transition-colors disabled:opacity-60 disabled:cursor-not-allowed'
  const styles: Record<string, string> = {
    primary: 'bg-primary text-offWhite hover:bg-brown/90',
    secondary: 'bg-secondary text-darkBrown hover:bg-secondary/90',
    danger: 'bg-danger text-offWhite hover:bg-danger/90',
    ghost: 'bg-transparent text-darkBrown hover:bg-beige',
  }
  return (
    <button {...props} className={`${base} ${styles[variant]} ${className}`.trim()} />
  )
}
