import { cn } from '@/lib/utils'

type Tile = {
  label: string
  size: 'small' | 'medium' | 'wide'
  tone: 'accent' | 'muted' | 'outline'
}

const tiles: Tile[] = [
  { label: 'Spartan OS', size: 'wide', tone: 'accent' },
  { label: 'Windows Phone UI', size: 'medium', tone: 'muted' },
  { label: 'Android', size: 'medium', tone: 'accent' },
  { label: 'Custom tiles', size: 'medium', tone: 'outline' },
  { label: 'High contrast', size: 'medium', tone: 'muted' },
  { label: 'Kenneth McCullers', size: 'wide', tone: 'muted' },
]

const sizeClasses: Record<Tile['size'], string> = {
  small: 'col-span-1 row-span-1',
  medium: 'col-span-2 row-span-2',
  wide: 'col-span-4 row-span-2',
}

const toneClasses: Record<Tile['tone'], string> = {
  accent: 'bg-primary text-primary-foreground',
  muted: 'bg-secondary text-secondary-foreground',
  outline: 'border-2 border-primary text-foreground',
}

export function TileGrid() {
  return (
    <ul
      aria-label="Spartan OS at a glance"
      className="grid grid-cols-4 auto-rows-[2.75rem] gap-2 sm:auto-rows-[3.5rem]"
    >
      {tiles.map((tile, index) => (
        <li
          key={tile.label}
          style={{ animationDelay: `${index * 80}ms` }}
          className={cn(
            'flex items-end p-3 animate-in fade-in slide-in-from-right-8 duration-500 fill-mode-both',
            sizeClasses[tile.size],
            toneClasses[tile.tone],
          )}
        >
          <span className="text-sm font-normal leading-tight">{tile.label}</span>
        </li>
      ))}
    </ul>
  )
}
