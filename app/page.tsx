import { InfoSection } from '@/components/info-section'
import { RepoLinks } from '@/components/repo-links'
import { TileGrid } from '@/components/tile-grid'

const navItems = [
  { href: '#what', label: 'what' },
  { href: '#why', label: 'why' },
  { href: '#where', label: 'where' },
  { href: '#who', label: 'who' },
]

export default function Page() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 md:px-10">
      <header className="flex items-center justify-between py-6">
        <span className="text-sm font-semibold uppercase tracking-widest">Spartan OS</span>
        <nav aria-label="Sections">
          <ul className="flex gap-4 text-sm text-muted-foreground">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
          <div className="flex flex-col gap-6">
            <h1 className="text-6xl font-light lowercase leading-none tracking-tight md:text-8xl">
              spartan os
            </h1>
            <p className="text-lg font-normal text-primary">Now on GitHub</p>
            <p className="max-w-md text-xl font-light leading-relaxed text-muted-foreground text-pretty">
              A recreation of the Windows Phone UI for Android.
            </p>
          </div>
          <TileGrid />
        </section>

        <InfoSection id="what" title="what it is">
          <p>
            Spartan OS is a recreation of the Windows Phone UI for Android, featuring custom tile
            layouts and high-contrast design.
          </p>
        </InfoSection>

        <InfoSection id="why" title="why it matters">
          <p>It brings back the classic Windows Phone user experience to modern Android devices.</p>
        </InfoSection>

        <InfoSection id="where" title="where to see it">
          <div className="flex flex-col gap-6">
            <p>The project lives across multiple GitHub repositories.</p>
            <RepoLinks />
          </div>
        </InfoSection>

        <InfoSection id="who" title="who made it">
          <p>Kenneth McCullers</p>
        </InfoSection>
      </main>

<footer className="flex flex-col gap-2 border-t border-border py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
  <span>Spartan OS by Kenneth McCullers</span>
  <a
    href="https://github.com/kennethmccullers29-dot"
    target="_blank"
    rel="noopener noreferrer"
    className="text-primary underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
  >
    github.com/kennethmccullers29-dot
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
</footer>
    </div>
  )
}
