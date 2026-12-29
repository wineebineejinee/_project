'use client'

import { MEMES } from '@/lib/ascii'
import { AsciiArt } from '@/components/ascii-art'
import { CharacterImg, Meme, ScreenTitle } from '@/components/parts'
import { CHARACTER_NAMES, characterImage, type Character } from '@/lib/scenes'

export function SettingsScreen({
  scene,
  character,
  onChangeCharacter,
}: {
  scene: 'C-1' | 'C-2'
  character: Character
  onChangeCharacter: () => void
}) {
  const img = characterImage(character, 1)

  return (
    <>
      <ScreenTitle>설정</ScreenTitle>

      <section className="card">
        <h2 className="card-title">목표 바꾸기</h2>
        <div className="goal-row">
          <label htmlFor="study-goal">학습시간</label>
          <input id="study-goal" className="input input-num" defaultValue="60" inputMode="numeric" />
          <span>분</span>
        </div>
        <button type="button" className="btn btn-primary">
          저장
        </button>
      </section>

      <section className="card">
        <div className="switch-row">
          <h2 className="card-title" id="demo-label">
            시연 모드
          </h2>
          <button type="button" role="switch" aria-checked="true" aria-labelledby="demo-label" className="switch">
            <span className="switch-knob" />
            <span className="switch-text">켜짐</span>
          </button>
        </div>
        <AsciiArt name="timeCar" />
        <Meme text={MEMES.demo} />
        <button type="button" className="btn btn-secondary">
          학습 30분 더하기
        </button>
        <button type="button" className="btn btn-secondary">
          하루 넘기기
        </button>
      </section>

      <section className="card">
        <h2 className="card-title">캐릭터 바꾸기</h2>
        <div className="char-row">
          <CharacterImg {...img} height={96} />
          <p className="row-name">{CHARACTER_NAMES[character]}</p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={onChangeCharacter}>
          바꾸기
        </button>
      </section>

      <section className="card" aria-label="기록 초기화">
        <button type="button" className="btn btn-secondary">
          기록 초기화
        </button>
      </section>

      {scene === 'C-2' && (
        <div className="overlay">
          <div className="card dialog" role="dialog" aria-modal="true" aria-labelledby="reset-title">
            <AsciiArt name="reset" />
            <h2 className="card-title dialog-title" id="reset-title">
              정말 지울까요?
            </h2>
            <p>모은 1,300코인과 직접 추가한 음식이 모두 사라지고 되돌릴 수 없어요</p>
            <div className="btn-row">
              <button type="button" className="btn btn-secondary">
                취소
              </button>
              <button type="button" className="btn btn-danger">
                지우기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
