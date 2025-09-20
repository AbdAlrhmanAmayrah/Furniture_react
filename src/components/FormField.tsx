import type { InputHTMLAttributes, ReactNode } from 'react'

type Props = {
  label: string
  error?: string | null
  children?: ReactNode
} & InputHTMLAttributes<HTMLInputElement>

export default function FormField({ label, error, children, className = '', ...props }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutralDark mb-1">{label}</label>
      {children || (
        <input
          {...props}
          className={`w-full rounded-lg border border-taupe focus:border-accent focus:ring-2 focus:ring-accent/20 px-3 py-2 outline-none ${className}`.trim()}
        />
      )}
      {error ? <p className="mt-1 text-xs text-danger">{error}</p> : null}
    </div>
  )
}
