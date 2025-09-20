type Props = {
  title: string
  description?: string
  children: React.ReactNode
}

export default function AuthCard({ title, description, children }: Props) {
  return (
    <div className="min-h-screen auth-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md card p-8">
        <h1 className="text-3xl font-bold text-neutralDark text-center mb-2">{title}</h1>
        {description ? (
          <p className="text-sm text-neutralDark/70 text-center mb-6">{description}</p>
        ) : null}
        {children}
      </div>
    </div>
  )
}
