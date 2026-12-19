export function InfoSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-4 border-t border-border py-12 md:flex-row md:gap-12 md:py-16"
    >
      <h2
        id={`${id}-title`}
        className="text-3xl font-light lowercase text-primary md:w-64 md:shrink-0 md:text-4xl"
      >
        {title}
      </h2>
      <div className="max-w-2xl text-lg leading-relaxed text-pretty">{children}</div>
    </section>
  )
}
