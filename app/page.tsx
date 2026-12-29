'use client'

import { useState } from 'react'
import { ScenePicker } from '@/components/scene-picker'
import { CharacterSelect } from '@/components/character-select'
import { MainScreen } from '@/components/main-screen'
import { StudyScreen } from '@/components/study-screen'
import { DietScreen } from '@/components/diet-screen'
import { GymScreen } from '@/components/gym-screen'
import { SettingsScreen } from '@/components/settings-screen'
import { TABS, stageOfScene, tabOfScene, type Character, type SceneId } from '@/lib/scenes'

export default function Page() {
  const [scene, setScene] = useState<SceneId>('P-1')
  const [character, setCharacter] = useState<Character>('female')
  const tab = tabOfScene(scene)

  return (
    <div className="shell">
      <ScenePicker scene={scene} onChange={setScene} />

      <div className="app" data-stage={stageOfScene(scene)}>
        <main className="app-main">
          {scene === 'P-1' && (
            <CharacterSelect
              onSelect={(c) => {
                setCharacter(c)
                setScene('M-1')
              }}
            />
          )}
          {tab === 'main' && <MainScreen scene={scene} character={character} />}
          {tab === 'study' && <StudyScreen scene={scene as 'S-1' | 'S-2' | 'S-3'} />}
          {tab === 'diet' && <DietScreen scene={scene} />}
          {tab === 'gym' && <GymScreen scene={scene as 'E-1'} />}
          {tab === 'settings' && (
            <SettingsScreen
              scene={scene as 'C-1' | 'C-2'}
              character={character}
              onChangeCharacter={() => setScene('P-1')}
            />
          )}
        </main>

        {tab && (
          <nav className="tabbar" aria-label="화면 메뉴">
            {TABS.map((t) => (
              <button
                key={t.tab}
                type="button"
                aria-current={t.tab === tab ? 'page' : undefined}
                onClick={() => setScene(t.first)}
              >
                {t.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  )
}
