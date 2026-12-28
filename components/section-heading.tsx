interface SectionHeadingProps {
  title: string
  children?: React.ReactNode
}

export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <h2 className="section-title">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  )
}
