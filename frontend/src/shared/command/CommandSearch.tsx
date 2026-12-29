import { Search } from 'lucide-react'
import { useId, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router'
import { cn } from '../ui/cn'
import { filterCommands, type Command } from './filterCommands'

type CommandSearchProps = { commands: Command[]; onClose: () => void }

export function CommandSearch({ commands, onClose }: CommandSearchProps) {
  const listId = useId()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [active, setActive] = useState(0)
  const results = filterCommands(commands, search)

  const run = (command?: Command) => {
    if (!command) return
    onClose()
    navigate(command.to)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (step && results.length > 0) {
      event.preventDefault()
      setActive((active + step + results.length) % results.length)
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      run(results[active])
    }
  }

  return (
    <>
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="size-5 text-muted" aria-hidden />
        <input
          autoFocus
          role="combobox"
          aria-expanded
          aria-controls={listId}
          aria-activedescendant={results[active] && `${listId}-${active}`}
          aria-label="Buscar en toda la aplicación"
          placeholder="Busca o salta a cualquier parte"
          className="min-h-14 w-full bg-transparent text-base outline-none"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setActive(0)
          }}
          onKeyDown={onKeyDown}
        />
      </div>
      <ul id={listId} role="listbox" aria-label="Resultados" className="p-2">
        {results.map((command, index) => (
          <li
            key={command.id}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={index === active}
            className={cn(
              'flex min-h-11 cursor-pointer items-center gap-3 rounded-control px-3 text-sm',
              index === active && 'bg-accent-50',
            )}
            onPointerMove={() => setActive(index)}
            onClick={() => run(command)}
          >
            <command.icon className="size-4 text-accent-600" aria-hidden />
            <span className="flex-1 font-medium">{command.label}</span>
            {command.hint && <span className="text-xs text-muted">{command.hint}</span>}
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="px-5 pb-6 text-sm text-muted">Nada coincide con «{search}».</p>
      )}
    </>
  )
}
