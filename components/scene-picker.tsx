'use client'

import { SCENES, type SceneId } from '@/lib/scenes'

const GROUPS = Array.from(new Set(SCENES.map((s) => s.group)))

export function ScenePicker({ scene, onChange }: { scene: SceneId; onChange: (s: SceneId) => void }) {
  return (
    <>
      <nav className="picker-list" aria-label="장면 고르기">
        <p className="picker-title">장면 고르기</p>
        {GROUPS.map((g) => (
          <div key={g} className="picker-group">
            <p className="picker-group-name">{g}</p>
            <ul>
              {SCENES.filter((s) => s.group === g).map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className="picker-item"
                    aria-current={s.id === scene ? 'true' : undefined}
                    onClick={() => onChange(s.id)}
                  >
                    {s.id} {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="picker-select">
        <label htmlFor="scene-select">장면 고르기</label>
        <select id="scene-select" value={scene} onChange={(e) => onChange(e.target.value as SceneId)}>
          {GROUPS.map((g) => (
            <optgroup key={g} label={g}>
              {SCENES.filter((s) => s.group === g).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} {s.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
    </>
  )
}
