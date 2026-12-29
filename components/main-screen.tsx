'use client'

import { MEMES } from '@/lib/ascii'
import { CharacterImg, Meme, Progress } from '@/components/parts'
import { MAIN_STAGE, STAGE_NAMES, characterImage, type Character } from '@/lib/scenes'

const DATA: Record<
  string,
  {
    coins: string
    pct: number
    next: string
    study: string
    diet: string
    gym: string
    bonusCount: string
    bonusGuide: string
  }
> = {
  'M-1': {
    coins: '0',
    pct: 0,
    next: '다음 단계까지 600코인',
    study: '오늘 0번 달성, 다음 보상까지 60분',
    diet: '오늘 0번 통과',
    gym: '오늘 0번 인증',
    bonusCount: '오늘 0번 받음',
    bonusGuide: '학습, 식단, 운동을 1번씩 하면 +300',
  },
  'M-2': {
    coins: '1,300',
    pct: 58,
    next: '다음 단계까지 500코인',
    study: '오늘 2번 달성, 다음 보상까지 35분',
    diet: '오늘 2번 통과',
    gym: '오늘 1번 인증',
    bonusCount: '오늘 1번 받음',
    bonusGuide: '운동을 1번 더 하면 +300',
  },
  'M-3': {
    coins: '6,100',
    pct: 100,
    next: '최고 단계예요',
    study: '오늘 25번 달성, 다음 보상까지 30분',
    diet: '오늘 0번 통과',
    gym: '오늘 0번 인증',
    bonusCount: '오늘 0번 받음',
    bonusGuide: '식단, 운동을 1번씩 더 하면 +300',
  },
  'M-4': {
    coins: '1,900',
    pct: 6,
    next: '다음 단계까지 1,700코인',
    study: '오늘 4번 달성, 다음 보상까지 30분',
    diet: '오늘 0번 통과',
    gym: '오늘 0번 인증',
    bonusCount: '오늘 0번 받음',
    bonusGuide: '식단, 운동을 1번씩 더 하면 +300',
  },
  'M-5': {
    coins: '3,700',
    pct: 4,
    next: '다음 단계까지 2,300코인',
    study: '오늘 13번 달성, 다음 보상까지 30분',
    diet: '오늘 0번 통과',
    gym: '오늘 0번 인증',
    bonusCount: '오늘 0번 받음',
    bonusGuide: '식단, 운동을 1번씩 더 하면 +300',
  },
}

export function MainScreen({ scene, character }: { scene: string; character: Character }) {
  const stage = MAIN_STAGE[scene]
  const d = DATA[scene]
  const img = characterImage(character, stage)

  return (
    <>
      <h1 className="app-name">거지에서 재벌까지</h1>
      <div className="char-frame">
        <CharacterImg {...img} height={280} />
      </div>
      <p className="stage-name">
        {stage}단계 {STAGE_NAMES[stage]}
      </p>
      <Meme text={MEMES[`stage${stage}`]} invert={stage === 5} />

      <section className="card" aria-label="누적 코인">
        <p className="label">누적 코인</p>
        <p className="big-num">{d.coins}</p>
        <Progress value={d.pct} label="다음 단계까지 진행도" />
        <p>{d.next}</p>
      </section>

      <section className="card">
        <h2 className="card-title">오늘의 목표</h2>
        <ul className="rows">
          {[
            ['학습', d.study],
            ['식단', d.diet],
            ['운동', d.gym],
          ].map(([name, text]) => (
            <li className="row" key={name}>
              <div>
                <p className="row-name">{name}</p>
                <p className="row-sub">{text}</p>
              </div>
              <span className="row-reward">+200</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="card-title">추가 보상</h2>
        <p className="row-name">{d.bonusCount}</p>
        <p>{d.bonusGuide}</p>
      </section>
    </>
  )
}
