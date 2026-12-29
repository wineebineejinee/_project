export type Character = 'female' | 'male' | 'snowman'
export type Stage = 1 | 2 | 3 | 4 | 5
export type Tab = 'main' | 'study' | 'diet' | 'gym' | 'settings'

export const CHARACTER_NAMES: Record<Character, string> = {
  female: '여자',
  male: '남자',
  snowman: '눈사람',
}

export const STAGE_NAMES: Record<Stage, string> = {
  1: '거지',
  2: '서민',
  3: '직장인',
  4: '부자',
  5: '재벌',
}

export function characterImage(character: Character, stage: Stage) {
  const file = `${character}_lv0${stage}.webp`
  return {
    src: `/images/${file}`,
    file,
    alt: `${stage}단계 ${STAGE_NAMES[stage]} ${CHARACTER_NAMES[character]} 캐릭터`,
  }
}

export const SCENES = [
  { id: 'P-1', label: '캐릭터 고르기', group: '캐릭터 고르기' },
  { id: 'M-1', label: '1단계 거지', group: '메인' },
  { id: 'M-2', label: '2단계 서민', group: '메인' },
  { id: 'M-3', label: '5단계 재벌', group: '메인' },
  { id: 'M-4', label: '3단계 직장인', group: '메인' },
  { id: 'M-5', label: '4단계 부자', group: '메인' },
  { id: 'S-1', label: '시작 전', group: '학습' },
  { id: 'S-2', label: '공부 중', group: '학습' },
  { id: 'S-3', label: '1시간 달성', group: '학습' },
  { id: 'D-1', label: '찾는 중', group: '식단' },
  { id: 'D-2', label: '통과', group: '식단' },
  { id: 'D-4', label: '단백질 부족', group: '식단' },
  { id: 'D-5', label: '열량 초과', group: '식단' },
  { id: 'D-6', label: '목록에 없음', group: '식단' },
  { id: 'D-7', label: '새로 추가', group: '식단' },
  { id: 'E-1', label: '올리기 전', group: '운동' },
  { id: 'E-2', label: '확인 중', group: '운동' },
  { id: 'E-3', label: '통과', group: '운동' },
  { id: 'E-4', label: '실패', group: '운동' },
  { id: 'E-5', label: '한도 초과', group: '운동' },
  { id: 'E-6', label: '오류', group: '운동' },
  { id: 'C-1', label: '설정', group: '설정' },
  { id: 'C-2', label: '기록 초기화 확인', group: '설정' },
] as const

export type SceneId = (typeof SCENES)[number]['id']

export const MAIN_STAGE: Record<string, Stage> = {
  'M-1': 1,
  'M-2': 2,
  'M-3': 5,
  'M-4': 3,
  'M-5': 4,
}

export function stageOfScene(scene: SceneId): Stage {
  if (scene === 'P-1') return 1
  return MAIN_STAGE[scene] ?? 2
}

export function tabOfScene(scene: SceneId): Tab | null {
  switch (scene[0]) {
    case 'M':
      return 'main'
    case 'S':
      return 'study'
    case 'D':
      return 'diet'
    case 'E':
      return 'gym'
    case 'C':
      return 'settings'
    default:
      return null
  }
}

export const TABS: { tab: Tab; label: string; first: SceneId }[] = [
  { tab: 'main', label: '메인', first: 'M-1' },
  { tab: 'study', label: '학습', first: 'S-1' },
  { tab: 'diet', label: '식단', first: 'D-1' },
  { tab: 'gym', label: '운동', first: 'E-1' },
  { tab: 'settings', label: '설정', first: 'C-1' },
]
