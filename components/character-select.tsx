'use client'

import { CharacterImg } from '@/components/parts'
import { CHARACTER_NAMES, characterImage, type Character } from '@/lib/scenes'

const CHARACTERS: Character[] = ['female', 'male', 'snowman']

export function CharacterSelect({ onSelect }: { onSelect: (c: Character) => void }) {
  return (
    <>
      <header className="select-head">
        <h1 className="app-name app-name-lg">거지에서 재벌까지</h1>
        <p className="select-sub">캐릭터를 골라주세요</p>
      </header>
      <ul className="pick-grid">
        {CHARACTERS.map((c) => {
          const img = characterImage(c, 1)
          return (
            <li key={c}>
              <button type="button" className="pick" onClick={() => onSelect(c)}>
                <CharacterImg {...img} height={150} />
                <span className="pick-name">{CHARACTER_NAMES[c]}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}
