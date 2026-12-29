import { FileText } from 'lucide-react'
import { expect, it } from 'vitest'
import { filterCommands } from './filterCommands'

const commands = [
  { id: '1', label: 'Cosmética Pacífico', hint: 'COT-00004', icon: FileText, to: '/a' },
  { id: '2', label: 'Tarifario', icon: FileText, to: '/b' },
]

it('ignores accents and case, and matches words in any order', () => {
  expect(filterCommands(commands, '00004 COSMETICA').map((c) => c.id)).toEqual(['1'])
})

it('shows everything before typing', () => {
  expect(filterCommands(commands, '')).toHaveLength(2)
})
