import { MEMES } from '@/lib/ascii'
import { AsciiArt } from '@/components/ascii-art'
import { Meme, Progress, ScreenTitle } from '@/components/parts'

const DATA = {
  'S-1': { art: 'bed', meme: MEMES.studyIdle, timer: '00:00:00', pct: 0, next: '60분 00초', total: '0분 (보상 0번)', running: false },
  'S-2': { art: 'wave', meme: MEMES.studyRun, timer: '00:42:15', pct: 70, next: '17분 45초', total: '2시간 42분 (보상 2번)', running: true },
  'S-3': { art: 'ogongwan', meme: MEMES.studyDone, timer: '00:00:00', pct: 0, next: '60분 00초', total: '3시간 00분 (보상 3번)', running: true },
} as const

export function StudyScreen({ scene }: { scene: keyof typeof DATA }) {
  const d = DATA[scene]
  return (
    <>
      <ScreenTitle>오늘의 학습</ScreenTitle>
      <AsciiArt name={d.art} />
      <Meme text={d.meme} />
      {scene === 'S-3' && <p className="reward-big">+200코인</p>}

      <section className="card" aria-label="학습 타이머">
        <p className="timer">{d.timer}</p>
        <Progress value={d.pct} label="다음 보상까지 진행도" />
        <div className="btn-row">
          <button type="button" className="btn btn-primary" disabled={d.running}>
            시작
          </button>
          <button type="button" className="btn btn-secondary" disabled={!d.running}>
            멈춤
          </button>
        </div>
        <dl className="pairs">
          <div>
            <dt>다음 보상까지</dt>
            <dd>{d.next}</dd>
          </div>
          <div>
            <dt>오늘 합계</dt>
            <dd>{d.total}</dd>
          </div>
        </dl>
      </section>
    </>
  )
}
