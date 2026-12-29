import { ART } from '@/lib/ascii'

const HANGUL = /([\u1100-\u11FF\u3130-\u318F\uAC00-\uD7A3])/

export const ART_LABELS: Record<keyof typeof ART, string> = {
  bed: '이불 속에서 자고 있는 사람 그림',
  wave: '주파수를 받는 사람 그림',
  ogongwan: '오공완 글자 그림',
  bowl: '밥심이라고 적힌 밥그릇 그림',
  yareu: '야르 글자 그림',
  wanted: '단백질을 찾는 실종 전단 그림. 실종 7g, 발견 8g',
  chart: '열량이 876으로 기준 700을 넘어 떡상한 그래프 그림',
  notFound: '404와 두리번거리는 얼굴 두 개 그림',
  dumbbell: '아령 그림',
  aiEyes: '눈을 크게 뜬 AI 화면 그림',
  ounwan: '오운완 글자 그림',
  kkabi: '까비 글자 그림',
  aiOff: 'AI 퇴근함, 야근 거부 팻말과 손을 흔드는 사람 그림',
  oops: '샤갈이라고 외치며 넘어진 사람 그림',
  timeCar: '30분, 하루가 적힌 시간 조작단 자동차 그림',
  reset: '으악이라고 적힌 상자와 날아가는 돈 그림. 전 재산 사회 환원 직전',
}

export function AsciiArt({ name }: { name: keyof typeof ART }) {
  const text = ART[name].replace(/^\n|\n$/g, '')
  const parts = text.split(HANGUL)

  return (
    <div className="ascii-wrap">
      <pre className="ascii" role="img" aria-label={ART_LABELS[name]}>
        {parts.map((part, i) =>
          i % 2 === 1 ? (
            <span className="hangul" key={i}>
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </pre>
    </div>
  )
}
