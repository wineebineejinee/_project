import { MEMES } from '@/lib/ascii'
import { AsciiArt } from '@/components/ascii-art'
import { Meme, ScreenTitle } from '@/components/parts'

const ART = {
  'E-1': 'dumbbell',
  'E-2': 'aiEyes',
  'E-3': 'ounwan',
  'E-4': 'kkabi',
  'E-5': 'aiOff',
  'E-6': 'oops',
} as const

const MEME: Partial<Record<keyof typeof ART, string>> = {
  'E-1': MEMES.gymIdle,
  'E-2': MEMES.gymCheck,
  'E-3': MEMES.gymPass,
  'E-4': MEMES.gymFail,
}

export function GymScreen({ scene }: { scene: keyof typeof ART }) {
  const meme = MEME[scene]
  const checking = scene === 'E-2'

  return (
    <>
      <ScreenTitle>운동 사진 인증</ScreenTitle>
      <AsciiArt name={ART[scene]} />
      {meme && <Meme text={meme} />}

      <section className="card" aria-label="사진 인증">
        {scene === 'E-3' && (
          <>
            <p className="result">결과: 통과</p>
            <p>이유: 러닝머신이 뚜렷하게 보입니다.</p>
            <div>
              <h2 className="card-title">보상 내역</h2>
              <ul className="rows">
                <li className="row">
                  <span>운동 인증</span>
                  <span className="row-reward">+200</span>
                </li>
                <li className="row">
                  <span>추가 보상 (3개 목표 달성)</span>
                  <span className="row-reward">+300</span>
                </li>
                <li className="row row-total">
                  <span>이번에 받은 코인</span>
                  <span className="row-reward">500</span>
                </li>
              </ul>
            </div>
          </>
        )}
        {scene === 'E-4' && (
          <>
            <p className="result">결과: 실패</p>
            <p>이유: 운동과 관련된 것이 보이지 않습니다.</p>
          </>
        )}
        {scene === 'E-5' && <p className="result">잠시 후 다시 시도해 주세요</p>}
        {scene === 'E-6' && <p className="result">사진을 확인하지 못했어요. 다시 시도해 주세요</p>}

        <div className="btn-block">
          <button type="button" className="btn btn-primary" disabled={checking}>
            {checking ? '확인하는 중...' : '사진 올리기'}
          </button>
          <p className="muted">얼굴이나 이름이 나오지 않게 운동 관련 사진을 올려주세요</p>
        </div>

        {scene === 'E-1' && <div className="preview preview-empty">올린 사진 미리보기</div>}
        {checking && <div className="preview preview-filled" role="img" aria-label="올린 사진 미리보기" />}
      </section>
    </>
  )
}
