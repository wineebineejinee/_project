import { MEMES } from '@/lib/ascii'
import { AsciiArt } from '@/components/ascii-art'
import { Meme, ScreenTitle } from '@/components/parts'

type Food = { name: string; kcal: number }

const GARAE: Food = { name: '가래떡', kcal: 210 }
const GAJAMI: Food = { name: '가자미구이', kcal: 246 }
const GAJI: Food = { name: '가지나물', kcal: 18 }

const BASKET: Record<string, Food[]> = {
  'D-4': [GARAE, GARAE],
  'D-5': [GARAE, GARAE, GARAE, GAJAMI],
}

const INPUT: Record<string, string> = { 'D-1': '가', 'D-6': '민초떡볶이' }

const TEETH = 18
const ZIGZAG = `polygon(0 0, 100% 0, ${Array.from({ length: TEETH * 2 + 1 }, (_, i) => {
  const x = 100 - (i * 100) / (TEETH * 2)
  return `${x}% ${i % 2 === 0 ? 'calc(100% - 10px)' : '100%'}`
}).join(', ')})`

export function DietScreen({ scene }: { scene: string }) {
  if (scene === 'D-7') return <AddFood />

  const basket = BASKET[scene] ?? []

  return (
    <>
      <ScreenTitle>오늘 먹은 한 끼</ScreenTitle>

      {scene === 'D-1' && (
        <>
          <AsciiArt name="bowl" />
          <Meme text={MEMES.dietIdle} />
        </>
      )}
      {scene === 'D-6' && (
        <>
          <AsciiArt name="notFound" />
          <Meme text={MEMES.dietNotFound} />
        </>
      )}
      {scene === 'D-2' && (
        <>
          <AsciiArt name="yareu" />
          <Receipt />
        </>
      )}

      <section className="card" aria-label="음식 담기">
        <div className="search">
          <label className="sr-only" htmlFor={`food-${scene}`}>
            음식 이름
          </label>
          <div className="input-row">
            <input
              key={scene}
              id={`food-${scene}`}
              className="input"
              placeholder="음식 이름"
              defaultValue={INPUT[scene] ?? ''}
            />
            <button type="button" className="btn btn-primary">
              담기
            </button>
          </div>
          {scene === 'D-1' && (
            <ul className="suggest" aria-label="추천 음식">
              {[GARAE, GAJAMI, GAJI].map((f) => (
                <li key={f.name}>
                  <button type="button" className="suggest-item">
                    <span className="food-name">
                      {f.name}
                      <span className="tag-slot" aria-hidden="true" />
                    </span>
                    <span>{f.kcal}kcal</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {scene === 'D-6' && (
          <div className="notice">
            <p>목록에 없는 음식이에요. 비슷한 음식을 고르거나 새로 추가해 주세요</p>
            <button type="button" className="btn btn-secondary">
              새로 추가
            </button>
          </div>
        )}

        <div>
          <h2 className="card-title">담은 음식 (통과하면 비워짐)</h2>
          {basket.length === 0 ? (
            <p className="muted">아직 없어요</p>
          ) : (
            <ul className="rows">
              {basket.map((f, i) => (
                <li className="row" key={i}>
                  <span className="food-name">
                    {f.name}
                    <span className="tag-slot" aria-hidden="true" />
                  </span>
                  <span className="row-right">
                    <span>{f.kcal}kcal</span>
                    <button type="button" className="btn btn-secondary btn-sm">
                      빼기
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button type="button" className="btn btn-primary" disabled={basket.length === 0}>
          판정하기
        </button>
      </section>

      {scene === 'D-2' && (
        <Result
          result="결과: 통과"
          reason="이유: 474kcal, 단백질 42.1g으로 기준에 맞아요"
          extra="200코인을 받았어요. 다음 끼니도 입력할 수 있어요"
        />
      )}
      {scene === 'D-4' && (
        <>
          <AsciiArt name="wanted" />
          <Result result="결과: 단백질 부족" reason="이유: 단백질이 8g이라 기준 15g보다 7g 모자라요" />
        </>
      )}
      {scene === 'D-5' && (
        <>
          <AsciiArt name="chart" />
          <Result result="결과: 열량 초과" reason="이유: 876kcal라서 기준 700kcal보다 176kcal 많아요" />
        </>
      )}

      <p className="source">음식 자료 출처: 식품의약품안전처</p>
    </>
  )
}

function Result({ result, reason, extra }: { result: string; reason: string; extra?: string }) {
  return (
    <section className="card" aria-label="판정 결과">
      <p className="result">{result}</p>
      <p>{reason}</p>
      {extra && <p>{extra}</p>}
    </section>
  )
}

function Receipt() {
  return (
    <div className="receipt-shadow">
      <section className="receipt" style={{ clipPath: ZIGZAG }} aria-label="한 끼 영수증">
        <h2 className="receipt-title">한 끼 영수증</h2>
        <ul className="receipt-lines">
          {[GARAE, GAJAMI, GAJI].map((f) => (
            <li key={f.name}>
              <span>{f.name}</span>
              <span>{f.kcal}kcal</span>
            </li>
          ))}
        </ul>
        <ul className="receipt-lines receipt-total">
          <li>
            <span>합계</span>
            <span>474kcal</span>
          </li>
          <li>
            <span>단백질</span>
            <span>42.1g</span>
          </li>
        </ul>
      </section>
    </div>
  )
}

function AddFood() {
  return (
    <>
      <ScreenTitle>오늘 먹은 한 끼</ScreenTitle>
      <section className="card" aria-label="음식 새로 추가">
        <h2 className="card-title">새로 추가</h2>
        <label className="field">
          <span>음식 이름</span>
          <input className="input" defaultValue="민초떡볶이" />
        </label>
        <label className="field">
          <span>열량 (kcal)</span>
          <input className="input" inputMode="numeric" />
        </label>
        <label className="field">
          <span>단백질 (g)</span>
          <input className="input" inputMode="decimal" />
        </label>
        <p className="muted">포장지의 영양정보를 보고 1인분 값을 적어주세요</p>
        <div className="btn-row">
          <button type="button" className="btn btn-secondary">
            취소
          </button>
          <button type="button" className="btn btn-primary">
            저장
          </button>
        </div>
      </section>
    </>
  )
}
