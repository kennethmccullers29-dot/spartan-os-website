const repos = [
  { name: 'SpartanLauncher', label: 'Launcher' },
  { name: 'SpartanLock', label: 'Lock Screen' },
  { name: 'SpartanBar', label: 'Status Bar + Navbar' },
  { name: 'SpartanTube', label: 'YouTube Client' },
]

const owner = 'kennethmccullers29-dot'

export function RepoLinks() {
  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {repos.map((repo) => (
        <li key={repo.name}>
          <a
            href={`https://github.com/${owner}/${repo.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-28 flex-col justify-between bg-secondary p-4 transition-colors hover:bg-primary focus-visible:bg-primary focus-visible:outline-none"
          >
            <span className="text-sm text-muted-foreground transition-colors group-hover:text-primary-foreground group-focus-visible:text-primary-foreground">
              {repo.label}
            </span>
            <span className="text-lg font-semibold text-foreground group-hover:text-primary-foreground group-focus-visible:text-primary-foreground">
              {repo.name}
              <span className="sr-only"> on GitHub (opens in a new tab)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
