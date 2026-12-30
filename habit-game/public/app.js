// 거지에서 재벌까지: 게임 동작
// 페이즈 1: 화면 이동, 캐릭터 고르기와 바꾸기
// 페이즈 2: 저장, 학습 타이머
// 페이즈 3: 코인, 성장, 날짜, 설정, 시연 모드
// 페이즈 4: 식단 판정, 음식 직접 추가 (기본 음식 목록은 foods.js)
// 페이즈 5: 운동 사진 인증 (사진 판별은 서버의 app.py)

// ---------- 아스키 그림 (한 글자도 바꾸지 않는다) ----------

const ART = {
  bed: String.raw`
   z  Z
.-----------------------.
|(-_-)~~~~~~~~~~~~~~~~~~|
|~~~~~~~~~~~~~~~~~~~~~~~|
'-----------------------'
 ||                   ||
`,
  wave: String.raw`
    _______      |     |     |
   | >   < |    ||| | ||| | |||
    \__=__/   ||||||||||||||||||||
    /|___|\     ||| | ||| | |||
 __/_[___]_\__   |     |     |
|_____________|
`,
  ogongwan: String.raw`
   ######     #########     #####  ##
  ##    ##           ##    ##   ## ##
  ##    ##       ##         #####  ####
   ######    ############     #    ##
     ##         ######     ####### ##
     ##        ##    ##    ##
############    ######     ##########
`,
  bowl: String.raw`
  (   (   (
.-----------.
 \  밥 심  /
  '-------'
`,
  yareu: String.raw`
 ######    ##      ###########
##    ##   ##               ##
##    ##   ####    ###########
##    ##   ##      ##
##    ##   ####    ###########
 ######    ##
           ##     #############
`,
  wanted: String.raw`
.-----------------------.
|     사람을, 아니      |
|  단백질을 찾습니다    |
|        .-----.        |
|        | ??? |        |
|        '-----'        |
|  실종 7g  /  발견 8g  |
'-----------------------'
`,
  chart: String.raw`
|                     __/
|                 ___/  876
|- - - - - - - - / - - -700
|            ___/
|        ___/
|_______/
'---------------------------
     열 량   떡 상
`,
  notFound: String.raw`
   4   0   4
( o_o)?  ( o_o)?
`,
  dumbbell: String.raw`
  .--.                      .--.
.-|  |-.                  .-|  |-.
| |  | |==================| |  | |
'-|  |-'                  '-|  |-'
  '--'                      '--'
`,
  aiEyes: String.raw`
.-------------------.
|   .---.   .---.   |
|  (  O  ) (  O  )  |
|   '---'   '---'   |
|        ___        |
'-------------------'
   A I   눈 빔
`,
  ounwan: String.raw`
   ######       ######      #####  ##
  ##    ##     ##    ##    ##   ## ##
  ##    ##      ######      #####  ####
   ######    ############     #    ##
     ##           ##       ####### ##
     ##        ##          ##
############   #########   ##########
`,
  kkabi: String.raw`
##### ##### ##      ##   ##  ##
   ##    ## ##      ##   ##  ##
   ##    ## ####    #######  ##
  ##    ##  ##      ##   ##  ##
 ##    ##   ##      ##   ##  ##
##    ##    ##      #######  ##
            ##               ##
`,
  aiOff: String.raw`
.---------------.
|   AI 퇴근함   |     ( -_-)/
|   (야근 거부) |    <|   |
'-------.-------'     |   |
        |            _/   \_
`,
  oops: String.raw`
 _|__|_        .---------.
  |  |  ~ ~    |  샤갈!  |
__/__/__       '--.------'
          ( >_<)-'
`,
  timeCar: String.raw`
    .------------------.
 __/  시간 조작단       \__
|  o   30분   |  하루   o  |
'--(_)----------------(_)--'
`,
  reset: String.raw`
    $   $   $
     \  |  /
   .---------.
   |  으 악  |
   '---------'
전 재산 사회 환원 직전
`,
};

// ---------- 밈 문장 (유행이 지나면 여기만 고친다) ----------

const MEMES = {
  stage1: '"돈 다 어디 갔어?" ...원래 없었음',
  stage2: '"장바구니에 바게트까지? 이게 플렉스지"',
  stage3: '"월급이 통장을 스치고 지나갔습니다"',
  stage4: '"가격표? 그게 뭔데"',
  stage5: '"재벌맥싱 완료. 회의는 내일로 미루게"',
  studyIdle: '"이불 밖은 위험해"',
  studyRun: '재벌 되는 주파수 수신 중...',
  studyDone: '"난 여기서 1시간을 채워버려"',
  dietIdle: '"오늘은 먹었음 청년"',
  dietNotFound: '"그게 뭔데 어떻게 먹는 건데"',
  gymIdle: '"운동의 증거를 제출하시오"',
  gymCheck: '"뚫어져라 보는 중. 눈싸움 아님"',
  gymPass: '"운동 많이 된다"',
  gymFail: '"운동 어디 감? (두리번)"',
  demo: '"난 여기서 하루를 넘겨버려"',
};

// 그림을 볼 수 없는 사람에게 읽어 줄 설명
const ART_LABELS = {
  bed: '이불 속에서 자고 있는 사람 그림',
  wave: '헤드폰을 쓰고 주파수를 받는 사람 그림',
  ogongwan: '오공완 글자 그림',
  bowl: '밥심이라고 적힌 밥그릇 그림',
  yareu: '야르 글자 그림',
  wanted: '단백질을 찾는 전단지 그림',
  chart: '열량이 떡상하는 그래프 그림',
  notFound: '404와 두리번거리는 얼굴 두 개 그림',
  dumbbell: '덤벨 그림',
  aiEyes: '눈을 크게 뜬 AI 그림',
  ounwan: '오운완 글자 그림',
  kkabi: '까비 글자 그림',
  aiOff: 'AI가 퇴근한다는 팻말 그림',
  oops: '샤갈이라고 외치며 넘어진 사람 그림',
  timeCar: '30분과 하루가 적힌 시간 조작단 자동차 그림',
  reset: '으악이라고 적힌 상자에서 돈이 날아가는 그림',
};

// ---------- 캐릭터, 단계, 목표 ----------

const CHARACTERS = { female: '여자', male: '남자', snowman: '눈사람' };

// coins는 그 단계가 되는 데 필요한 누적 코인
const STAGES = {
  1: { name: '거지', coins: 0 },
  2: { name: '서민', coins: 600 },
  3: { name: '직장인', coins: 1800 },
  4: { name: '부자', coins: 3600 },
  5: { name: '재벌', coins: 6000 },
};

const GOALS = { study: '학습', diet: '식단', exercise: '운동' };
const GOAL_COINS = 200; // 목표를 한 번 달성할 때마다
const SET_COINS = 300; // 세 목표를 1번씩 모두 달성할 때마다

const MIN_STUDY_MINUTES = 30;
const MAX_STUDY_MINUTES = 180;

// 한 끼 기준. 700kcal와 15g도 통과다
const MAX_KCAL = 700;
const MIN_PROTEIN = 15;

// ---------- 음식 찾기 ----------

// "가래 떡"과 "가래떡"을 같은 이름으로 본다
function foodKey(name) {
  return name.replace(/\s/g, '');
}

// 기본 목록과 직접 추가한 음식을 합친다. 이름이 같으면 기본 목록을 쓴다
function allFoods(customFoods) {
  const basic = new Set(FOODS.map((food) => foodKey(food.name)));
  return [...FOODS, ...customFoods.filter((food) => !basic.has(foodKey(food.name)))];
}

function findFood(name, customFoods = state.customFoods) {
  return allFoods(customFoods).find((food) => foodKey(food.name) === foodKey(name));
}

// ---------- 저장 ----------
// 저장 모양은 PRD 8장을 따른다. 읽기는 load, 쓰기는 save에서만 한다.
// 친구들에게 주소를 알린 뒤에는 이 모양을 바꾸지 않는다.

const SAVE_KEY = 'habit-game';

// 한국 날짜를 2026-12-29 모양으로 구한다 (sv-SE는 날짜를 이 모양으로 쓰는 스웨덴 표기)
function koreaToday() {
  return new Date(Date.now()).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
}

function newState() {
  return {
    character: null,
    coins: 0,
    today: koreaToday(),
    goals: { studyMinutes: 60 },
    timerStart: null, // 타이머를 켠 시각. 꺼져 있으면 null
    studySeconds: 0, // 오늘 공부한 전체 시간
    studyProgress: 0, // 마지막 보상 뒤에 쌓인 시간
    meal: [], // 담은 음식의 이름. 두 번 담으면 두 번 들어간다
    customFoods: [], // 직접 추가한 음식의 name, kcal, protein
    counts: { study: 0, diet: 0, exercise: 0 },
    bonusCount: 0,
    demoMode: false,
  };
}

const isCount = (value) => Number.isInteger(value) && value >= 0;
const isStudyGoal = (value) =>
  Number.isInteger(value) && value >= MIN_STUDY_MINUTES && value <= MAX_STUDY_MINUTES;

const isAmount = (value) => Number.isFinite(value) && value >= 0;
const isFood = (food) =>
  typeof food?.name === 'string' && foodKey(food.name) !== '' && isAmount(food.kcal) && isAmount(food.protein);

// 저장된 값이 쓸 수 있는 값인지 항목마다 확인한다
const CHECKS = {
  character: (value) => value === null || Object.hasOwn(CHARACTERS, value),
  coins: isCount,
  today: (value) => /^\d{4}-\d{2}-\d{2}$/.test(value),
  goals: (value) => isStudyGoal(value?.studyMinutes),
  timerStart: (value) => value === null || isCount(value),
  studySeconds: isCount,
  studyProgress: isCount,
  meal: Array.isArray,
  customFoods: Array.isArray,
  counts: (value) => Object.keys(GOALS).every((goal) => isCount(value?.[goal])),
  bonusCount: isCount,
  demoMode: (value) => typeof value === 'boolean',
};

// 저장된 값이 없거나 깨져 있으면 처음 값으로 시작한다.
// 일부만 깨졌으면 그 항목만 처음 값으로 두고 나머지는 살린다.
function load() {
  const loaded = newState();
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(SAVE_KEY));
  } catch {
    // 읽을 수 없는 값이면 아래에서 처음 값을 그대로 쓴다
  }
  for (const key of Object.keys(CHECKS)) {
    if (CHECKS[key](saved?.[key])) loaded[key] = saved[key];
  }
  // 쓸 수 없는 음식은 빼고, 담은 음식은 목록에 있는 것만 남긴다
  loaded.customFoods = loaded.customFoods.filter(isFood);
  loaded.meal = loaded.meal.filter((name) =>
    typeof name === 'string' && findFood(name, loaded.customFoods));
  return loaded;
}

function save() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

let state = load();

// ---------- 코인과 성장 ----------

// 단계는 저장하지 않고 코인으로 매번 계산한다
function currentStage() {
  return [5, 4, 3, 2].find((stage) => state.coins >= STAGES[stage].coins) ?? 1;
}

// 목표를 한 번 달성했을 때 부른다. 코인은 여기서만 늘어난다.
// 학습, 식단, 운동이 모두 이 함수를 쓴다.
function achieve(goal) {
  state.counts[goal] += 1;
  state.coins += GOAL_COINS;

  // 오늘 횟수 중 가장 작은 수가 완성한 세트 수다. 새로 완성했을 때만 추가로 준다
  const sets = Math.min(...Object.values(state.counts));
  if (sets > state.bonusCount) {
    state.coins += SET_COINS * (sets - state.bonusCount);
    state.bonusCount = sets;
  }
}

// ---------- 날짜 ----------

// 오늘 기록만 비운다. 코인, 캐릭터, 직접 추가한 음식은 그대로 둔다
function clearToday() {
  state.timerStart = null;
  state.studySeconds = 0;
  state.studyProgress = 0;
  state.meal = [];
  state.counts = { study: 0, diet: 0, exercise: 0 };
  state.bonusCount = 0;
  studyDone = false;
  dietScene = 'search';
  if (exerciseScene !== 'checking') exerciseScene = 'idle';
}

// 한국 시간으로 날짜가 바뀌었으면 오늘 기록을 비운다.
// 타이머를 켠 채 자정을 넘겼으면 자정까지의 시간으로 어제 보상을 먼저 준다.
function checkDay() {
  const today = koreaToday();
  if (state.today === today) return false;
  const midnight = Date.parse(`${state.today}T00:00:00+09:00`) + 24 * 60 * 60 * 1000;
  settleStudy(Math.min(Date.now(), midnight));
  clearToday();
  state.today = today;
  save();
  return true;
}

// ---------- 그리기 ----------

// 지금 보고 있는 화면 이름
let currentScreen = null;

const app = document.getElementById('app');
const menu = document.getElementById('menu');

// text를 따로 주면 숫자를 바꾼 그림을 그린다
function drawArt(pre, name, art = ART[name]) {
  const text = art.replace(/^\n|\n$/g, '');
  pre.textContent = '';
  // 한글은 영어 두 글자 너비가 되도록 한 글자씩 <span>으로 감싼다
  for (const part of text.split(/([ㄱ-ㅎㅏ-ㅣ가-힣])/)) {
    if (/^[ㄱ-ㅎㅏ-ㅣ가-힣]$/.test(part)) {
      const span = document.createElement('span');
      span.textContent = part;
      pre.append(span);
    } else {
      pre.append(part);
    }
  }
  pre.setAttribute('role', 'img');
  pre.setAttribute('aria-label', ART_LABELS[name]);
}

function setCharacterImage(img, character, stage) {
  const src = `images/${character}_lv0${stage}.webp`;
  if (img.getAttribute('src') !== src) img.src = src;
  img.alt = `${stage}단계 ${STAGES[stage].name} ${CHARACTERS[character]} 캐릭터`;
}

function setBar(bar, percent) {
  bar.setAttribute('aria-valuenow', percent);
  bar.firstElementChild.style.width = `${percent}%`;
}

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

// 1300을 1,300으로 적는다
const withComma = (number) => number.toLocaleString('ko-KR');

// 단계가 바뀌면 그림, 문장, 배경을 함께 바꾼다
function drawCharacter() {
  const stage = currentStage();
  // 캐릭터 고르기에서는 1단계 배경을 쓴다
  app.dataset.stage = currentScreen === 'pick' ? 1 : stage;
  drawWorld(document.getElementById('pick-world'), 1);
  if (!state.character) return;
  setCharacterImage(document.getElementById('main-character'), state.character, stage);
  setCharacterImage(document.getElementById('settings-character'), state.character, stage);
  setText('settings-character-name', CHARACTERS[state.character]);
  setText('stage-name', `${stage}단계 ${STAGES[stage].name}`);
  setText('stage-meme', MEMES[`stage${stage}`]);
  drawWorld(document.getElementById('main-world'), stage);
}

// 다음 추가 보상에 부족한 목표를 알려준다
function bonusGuide() {
  const counts = state.counts;
  const fewest = Math.min(...Object.values(counts));
  const missing = Object.keys(GOALS).filter((goal) => counts[goal] === fewest);
  const names = missing.map((goal) => GOALS[goal]).join(', ');
  const nothingYet = Object.values(counts).every((count) => count === 0);
  return `${names}을 1번${missing.length > 1 ? '씩' : ''}${nothingYet ? '' : ' 더'} 하면 +${SET_COINS}`;
}

function drawMain() {
  const stage = currentStage();
  const next = STAGES[stage + 1];
  setText('coins', withComma(state.coins));
  setText('hud-coins', withComma(state.coins));
  setText('next-stage', next ? `다음 단계까지 ${withComma(next.coins - state.coins)}코인` : '최고 단계예요');
  const from = STAGES[stage].coins;
  setBar(document.getElementById('coin-bar'),
    next ? Math.floor(((state.coins - from) / (next.coins - from)) * 100) : 100);

  // 남은 시간이 1분보다 짧아도 0분으로 보이지 않게 올림한다
  const leftMinutes = Math.ceil((goalSeconds() - studyProgressNow()) / 60);
  setText('main-study', `오늘 ${state.counts.study}번 달성, 다음 보상까지 ${leftMinutes}분`);
  setText('main-diet', `오늘 ${state.counts.diet}번 통과`);
  setText('main-exercise', `오늘 ${state.counts.exercise}번 인증`);
  setText('bonus-count', `오늘 ${state.bonusCount}번 받음`);
  setText('bonus-guide', bonusGuide());
}

function drawSettings() {
  const demoSwitch = document.getElementById('demo-switch');
  demoSwitch.setAttribute('aria-checked', state.demoMode);
  demoSwitch.textContent = state.demoMode ? '켜짐' : '꺼짐';
  document.getElementById('demo-tools').hidden = !state.demoMode;
  setText('reset-coins', withComma(state.coins));
}

function drawAll() {
  drawCharacter();
  drawMain();
  drawStudy();
  drawDiet();
  drawExercise();
  drawSettings();
}

// ---------- 학습 타이머 ----------
// 숫자를 1씩 더하지 않는다. 시작 시각을 저장해 두고 현재 시각에서 뺀다.
// 그래서 새로고침하거나 휴대폰 화면이 꺼져도 시간이 맞다.

const studyArt = document.getElementById('study-art');
const studyStart = document.getElementById('study-start');
const studyStop = document.getElementById('study-stop');

// 1시간을 채운 장면(오공완)을 보여줄지. [멈춤]을 누르거나 다른 화면에 다녀오면 꺼진다
let studyDone = false;

const goalSeconds = () => state.goals.studyMinutes * 60;

// 타이머를 켠 뒤 지난 시간(초). 기기 시계를 뒤로 돌려도 음수가 되지 않게 한다
function runningSeconds(until = Date.now()) {
  if (state.timerStart === null) return 0;
  return Math.max(0, Math.floor((until - state.timerStart) / 1000));
}

const studyProgressNow = () => state.studyProgress + runningSeconds();

// 타이머가 켜진 뒤 지난 시간을 기록에 옮기고, 채운 목표만큼 달성 처리한다.
// 남은 시간은 다음 보상으로 이어지고 타이머는 멈추지 않는다.
function settleStudy(until = Date.now()) {
  const seconds = runningSeconds(until);
  state.studySeconds += seconds;
  state.studyProgress += seconds;
  if (state.timerStart !== null) state.timerStart += seconds * 1000;

  while (state.studyProgress >= goalSeconds()) {
    state.studyProgress -= goalSeconds();
    achieve('study');
    studyDone = true;
  }
  save();
}

// 시간이 흘러서 생긴 변화(날짜, 학습 목표 달성)를 기록에 반영한다.
// 1초에 네 번 부르고, 버튼을 눌렀을 때도 먼저 부른다.
function catchUp() {
  const newDay = checkDay();
  const reached = studyProgressNow() >= goalSeconds();
  if (reached) settleStudy();
  if (newDay || reached) {
    drawAll();
  } else if (state.timerStart !== null) {
    drawMain();
    drawStudy();
  }
}

function startStudy() {
  catchUp();
  if (state.timerStart !== null) return;
  state.timerStart = Date.now();
  studyDone = false;
  save();
  drawAll();
}

function stopStudy() {
  catchUp();
  settleStudy();
  state.timerStart = null;
  studyDone = false;
  save();
  drawAll();
}

const twoDigits = (number) => String(number).padStart(2, '0');

function drawStudy() {
  const running = state.timerStart !== null;
  const progress = studyProgressNow();
  const left = goalSeconds() - progress;
  const totalMinutes = Math.floor((state.studySeconds + runningSeconds()) / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  // 다 채우기 전에 100%로 보이지 않게 내림한다
  setBar(document.getElementById('study-bar'), Math.floor((progress / goalSeconds()) * 100));

  document.getElementById('study-timer').textContent = [
    Math.floor(progress / 3600), Math.floor(progress / 60) % 60, progress % 60,
  ].map(twoDigits).join(':');

  document.getElementById('study-left').textContent =
    `${Math.floor(left / 60)}분 ${twoDigits(left % 60)}초`;
  document.getElementById('study-total').textContent =
    (totalHours ? `${totalHours}시간 ${twoDigits(totalMinutes % 60)}분` : `${totalMinutes}분`) +
    ` (보상 ${state.counts.study}번)`;

  studyStart.disabled = running;
  studyStop.disabled = !running;

  // 장면: 시작 전 S-1, 공부 중 S-2, 1시간 달성 S-3. 바뀔 때만 다시 그린다
  let art = 'bed';
  let meme = 'studyIdle';
  if (running) [art, meme] = ['wave', 'studyRun'];
  if (studyDone) [art, meme] = ['ogongwan', 'studyDone'];
  document.getElementById('study-reward').hidden = !studyDone;
  if (studyArt.dataset.shown !== art) {
    studyArt.dataset.shown = art;
    drawArt(studyArt, art);
    document.getElementById('study-meme').textContent = MEMES[meme];
  }
}

// ---------- 식단 ----------

const foodInput = document.getElementById('food-input');
const addName = document.getElementById('add-name');
const addKcal = document.getElementById('add-kcal');
const addProtein = document.getElementById('add-protein');

// 지금 보여줄 장면
// search 찾는 중(D-1), pass 통과(D-2), protein 단백질 부족(D-4),
// kcal 열량 초과(D-5), notFound 목록에 없음(D-6), add 새로 추가(D-7)
let dietScene = 'search';

// 마지막으로 판정한 끼니: { foods, kcal, protein }
let judged = null;

// 소수 첫째 자리로 반올림한다. 컴퓨터가 소수를 더할 때 생기는 작은 오차도 없어진다
const round1 = (number) => Math.round(number * 10) / 10;

function addToMeal(food) {
  catchUp();
  state.meal.push(food.name);
  save();
  foodInput.value = '';
  dietScene = 'search';
  drawDiet();
}

function removeFromMeal(index) {
  state.meal.splice(index, 1);
  save();
  dietScene = 'search';
  drawDiet();
}

// [담기]: 이름이 목록과 같으면 담고, 없으면 안내를 보여준다
function submitFood() {
  if (foodKey(foodInput.value) === '') return;
  const food = findFood(foodInput.value);
  if (food) {
    addToMeal(food);
  } else {
    dietScene = 'notFound';
    drawDiet();
  }
}

// 열량을 먼저, 단백질을 나중에 본다.
// 통과하면 담은 음식을 비우므로 버튼을 두 번 눌러도 한 번만 보상한다.
function judgeMeal() {
  catchUp();
  if (state.meal.length === 0) return;
  const foods = state.meal.map((name) => findFood(name));
  const kcal = round1(foods.reduce((sum, food) => sum + food.kcal, 0));
  const protein = round1(foods.reduce((sum, food) => sum + food.protein, 0));
  judged = { foods, kcal, protein };

  if (kcal > MAX_KCAL) {
    dietScene = 'kcal';
  } else if (protein < MIN_PROTEIN) {
    dietScene = 'protein';
  } else {
    dietScene = 'pass';
    state.meal = [];
    achieve('diet');
    save();
  }
  drawAll();
  // 결과가 화면 밖에 있으면 보이는 곳으로 옮긴다
  if (dietScene === 'pass') window.scrollTo(0, 0);
  else document.getElementById('diet-scene').scrollIntoView({ block: 'center' });
}

function openAddForm() {
  dietScene = 'add';
  addName.value = foodInput.value.trim();
  addKcal.value = '';
  addProtein.value = '';
  setText('add-message', '');
  drawDiet();
  window.scrollTo(0, 0);
  addKcal.focus();
}

// 0 이상의 숫자만 받는다. 빈칸, 음수, 글자가 섞인 값이면 null
function readAmount(input) {
  const text = input.value.trim();
  const amount = Number(text);
  return /^\d+(\.\d+)?$/.test(text) && isAmount(amount) ? amount : null;
}

function saveNewFood() {
  const name = addName.value.trim();
  const kcal = readAmount(addKcal);
  const protein = readAmount(addProtein);
  const sameName = (food) => foodKey(food.name) === foodKey(name);

  if (name === '') {
    setText('add-message', '음식 이름을 적어주세요');
  } else if (FOODS.some(sameName)) {
    setText('add-message', '기본 목록에 있는 음식이에요. 검색해서 담아주세요');
  } else if (kcal === null || protein === null) {
    setText('add-message', '열량과 단백질은 0 이상의 숫자로 적어주세요');
  } else {
    // 같은 이름으로 다시 저장하면 새 값으로 바뀐다
    const food = { name, kcal, protein };
    state.customFoods = [...state.customFoods.filter((old) => !sameName(old)), food];
    addToMeal(food);
  }
}

// 음식 이름. 직접 추가한 음식에는 "직접 추가"를 붙인다.
// 사용자가 적은 글자가 화면 코드로 읽히지 않게 textContent로만 넣는다.
function foodName(food) {
  const name = document.createElement('span');
  name.textContent = food.name;
  if (!FOODS.includes(food)) {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = '직접 추가';
    name.append(tag);
  }
  return name;
}

function foodKcal(food) {
  const kcal = document.createElement('span');
  kcal.className = 'kcal';
  kcal.textContent = `${withComma(food.kcal)}kcal`;
  return kcal;
}

// 글자를 칠 때마다 비슷한 음식을 바로 아래에 보여준다
function drawSuggest() {
  const key = foodKey(foodInput.value);
  const found = key === '' ? [] : allFoods(state.customFoods).filter((food) => foodKey(food.name).includes(key));
  const list = document.getElementById('suggest');
  list.hidden = found.length === 0;
  list.replaceChildren(...found.map((food) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.append(foodName(food), foodKcal(food));
    button.addEventListener('click', () => addToMeal(food));
    const item = document.createElement('li');
    item.append(button);
    return item;
  }));
}

function drawMeal() {
  const foods = state.meal.map((name) => findFood(name));
  document.getElementById('meal-empty').hidden = foods.length > 0;
  document.getElementById('judge').disabled = foods.length === 0;
  document.getElementById('meal').replaceChildren(...foods.map((food, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button small';
    button.textContent = '빼기';
    button.setAttribute('aria-label', `${food.name} 빼기`);
    button.addEventListener('click', () => removeFromMeal(index));
    const right = document.createElement('span');
    right.className = 'food-right';
    right.append(foodKcal(food), button);
    const item = document.createElement('li');
    item.append(foodName(food), right);
    return item;
  }));
}

function drawReceipt() {
  document.getElementById('receipt-foods').replaceChildren(...judged.foods.map((food) => {
    const item = document.createElement('li');
    item.className = 'pair';
    item.append(foodName(food), foodKcal(food));
    return item;
  }));
  setText('receipt-kcal', `${withComma(judged.kcal)}kcal`);
  setText('receipt-protein', `${withComma(judged.protein)}g`);
}

// 전단지의 숫자를 바꾼다. 숫자가 길어져도 안쪽 너비 23칸을 지켜 테두리를 맞춘다
function wantedArt(missing, protein) {
  const make = (gap) => `실종 ${missing}g${gap}/${gap}발견 ${protein}g`;
  const width = (text) => text.length + 4; // 한글 네 글자가 한 칸씩 더 차지한다
  const text = width(make('  ')) <= 21 ? make('  ') : make(' ');
  const left = Math.floor((23 - width(text)) / 2);
  const line = ' '.repeat(left) + text + ' '.repeat(23 - width(text) - left);
  return ART.wanted.replace('  실종 7g  /  발견 8g  ', line);
}

function drawDiet() {
  const adding = dietScene === 'add';
  const failed = dietScene === 'protein' || dietScene === 'kcal';
  const scene = document.getElementById('diet-scene');
  const card = document.getElementById('diet-card');
  scene.hidden = adding;
  card.hidden = adding;
  document.getElementById('add-form').hidden = !adding;

  // 통과하지 못했으면 결과를 [판정하기] 아래에 보여준다
  if (failed) card.after(scene);
  else card.before(scene);

  const art = document.getElementById('diet-art');
  if (dietScene === 'search') drawArt(art, 'bowl');
  if (dietScene === 'notFound') drawArt(art, 'notFound');
  if (dietScene === 'pass') {
    drawArt(art, 'yareu');
    drawReceipt();
    setText('diet-result-title', '결과: 통과');
    setText('diet-result-reason',
      `이유: ${withComma(judged.kcal)}kcal, 단백질 ${withComma(judged.protein)}g으로 기준에 맞아요`);
  }
  if (dietScene === 'protein') {
    const missing = round1(MIN_PROTEIN - judged.protein);
    drawArt(art, 'wanted', wantedArt(missing, judged.protein));
    setText('diet-result-title', '결과: 단백질 부족');
    setText('diet-result-reason',
      `이유: 단백질이 ${judged.protein}g이라 기준 ${MIN_PROTEIN}g보다 ${missing}g 모자라요`);
  }
  if (dietScene === 'kcal') {
    drawArt(art, 'chart', ART.chart.replace('876', judged.kcal));
    setText('diet-result-title', '결과: 열량 초과');
    setText('diet-result-reason',
      `이유: ${withComma(judged.kcal)}kcal라서 기준 ${MAX_KCAL}kcal보다 ${withComma(round1(judged.kcal - MAX_KCAL))}kcal 많아요`);
  }

  const meme = { search: MEMES.dietIdle, notFound: MEMES.dietNotFound }[dietScene];
  document.getElementById('diet-meme-line').hidden = !meme;
  setText('diet-meme', meme ?? '');
  document.getElementById('receipt').hidden = dietScene !== 'pass';
  document.getElementById('diet-result').hidden = !failed && dietScene !== 'pass';
  document.getElementById('diet-result-reward').hidden = dietScene !== 'pass';
  document.getElementById('not-found').hidden = dietScene !== 'notFound';
  drawSuggest();
  drawMeal();
}

// ---------- 운동 ----------

const PHOTO_SIZE = 1024; // 보내기 전에 사진의 긴 쪽을 이 크기로 줄인다 (픽셀)
const PHOTO_WAIT = 30 * 1000; // 이 시간 동안 답이 없으면 오류로 본다

const photoInput = document.getElementById('photo-input');
const photoButton = document.getElementById('photo-button');
const previewPhoto = document.getElementById('preview-photo');

// 지금 보여줄 장면
// idle 올리기 전(E-1), checking 확인 중(E-2), pass 통과(E-3),
// fail 실패(E-4), limit 한도 초과(E-5), error 그 밖의 오류(E-6)
let exerciseScene = 'idle';
let exerciseReason = ''; // AI가 알려준 이유
let exerciseEarned = 0; // 이번에 받은 코인
let checkNumber = 0; // 몇 번째 확인인지. 기록을 초기화하면 늦게 온 답을 버린다

const EXERCISE_SCENES = {
  idle: { art: 'dumbbell', meme: 'gymIdle' },
  checking: { art: 'aiEyes', meme: 'gymCheck' },
  pass: { art: 'ounwan', meme: 'gymPass', title: '결과: 통과' },
  fail: { art: 'kkabi', meme: 'gymFail', title: '결과: 실패' },
  limit: { art: 'aiOff', title: '잠시 후 다시 시도해 주세요' },
  error: { art: 'oops', title: '사진을 확인하지 못했어요. 다시 시도해 주세요' },
};

// 휴대폰 사진은 커서 그대로 보내면 서버가 받지 못한다. 줄여서 JPEG로 바꾼다.
// 이때 사진에 숨어 있는 촬영 위치 같은 정보도 없어진다.
async function shrinkPhoto(file) {
  const photo = await createImageBitmap(file);
  const scale = Math.min(1, PHOTO_SIZE / Math.max(photo.width, photo.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(photo.width * scale));
  canvas.height = Math.max(1, Math.round(photo.height * scale));
  const pen = canvas.getContext('2d');
  pen.fillStyle = '#ffffff'; // JPEG에는 투명한 곳이 없어서 흰색으로 채운다
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(photo, 0, 0, canvas.width, canvas.height);
  photo.close();
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('사진을 줄이지 못했다'))), 'image/jpeg', 0.85);
  });
}

// 서버에 물어보고 { scene, reason }을 돌려준다. 오류가 나도 다시 보내지 않는다
async function askServer(photo) {
  const response = await fetch('/api/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'image/jpeg' },
    body: photo,
    signal: AbortSignal.timeout(PHOTO_WAIT),
  });
  if (response.status === 429) return { scene: 'limit' };
  if (!response.ok) return { scene: 'error' };
  const answer = await response.json();
  if (typeof answer?.passed !== 'boolean' || typeof answer.reason !== 'string') return { scene: 'error' };
  return { scene: answer.passed ? 'pass' : 'fail', reason: answer.reason };
}

// 사진을 고르면 바로 확인을 시작한다
async function checkPhoto() {
  const file = photoInput.files[0];
  if (!file || exerciseScene === 'checking') return;
  checkNumber += 1;
  const myNumber = checkNumber;
  exerciseScene = 'checking';
  drawExercise();
  const previewUrl = URL.createObjectURL(file);
  previewPhoto.src = previewUrl;

  let result;
  try {
    result = await askServer(await shrinkPhoto(file));
  } catch {
    // 인터넷이 끊겼거나, 30초가 지났거나, 열 수 없는 사진이다
    result = { scene: 'error' };
  }

  URL.revokeObjectURL(previewUrl);
  if (myNumber !== checkNumber) return;
  clearPhoto();

  catchUp();
  exerciseScene = result.scene;
  exerciseReason = result.reason ?? '';
  if (result.scene === 'pass') {
    const before = state.coins;
    achieve('exercise');
    exerciseEarned = state.coins - before;
    save();
  }
  drawAll();
  if (currentScreen === 'exercise') window.scrollTo(0, 0);
}

// 비워 두지 않으면 같은 사진을 다시 골랐을 때 브라우저가 알려주지 않는다
function clearPhoto() {
  photoInput.value = '';
  previewPhoto.removeAttribute('src');
}

function forgetPhotoCheck() {
  checkNumber += 1;
  clearPhoto();
  exerciseScene = 'idle';
}

function drawExercise() {
  const { art, meme, title } = EXERCISE_SCENES[exerciseScene];
  const checking = exerciseScene === 'checking';
  const passed = exerciseScene === 'pass';
  const judgedByAi = passed || exerciseScene === 'fail';
  const failedToCheck = exerciseScene === 'limit' || exerciseScene === 'error';

  drawArt(document.getElementById('exercise-art'), art);
  document.getElementById('exercise-meme-line').hidden = !meme;
  setText('exercise-meme', meme ? MEMES[meme] : '');
  // 판정했으면 결과와 이유를, 확인하지 못했으면 안내 문구만 보여준다
  document.getElementById('exercise-result').hidden = !judgedByAi && !failedToCheck;
  document.getElementById('exercise-title').hidden = !judgedByAi;
  setText('exercise-title', judgedByAi ? title : '');
  setText('exercise-reason', judgedByAi ? `이유: ${exerciseReason}` : title ?? '');

  document.getElementById('exercise-reward').hidden = !passed;
  document.getElementById('exercise-bonus').hidden = exerciseEarned <= GOAL_COINS;
  setText('exercise-earned', withComma(exerciseEarned));

  photoButton.disabled = checking;
  photoButton.textContent = checking ? '확인하는 중...' : '사진 올리기';
  document.getElementById('preview').hidden = !checking && exerciseScene !== 'idle';
  document.getElementById('preview-empty').hidden = checking;
  previewPhoto.hidden = !checking;
}

// ---------- 화면 이동 ----------

function showScreen(name) {
  // 오공완을 본 뒤 다른 화면으로 가면, 돌아왔을 때는 공부 중 장면을 보여준다
  if (currentScreen === 'study' && name !== 'study') {
    studyDone = false;
    drawStudy();
  }
  currentScreen = name;

  for (const screen of document.querySelectorAll('.screen')) {
    screen.hidden = screen.id !== `screen-${name}`;
  }
  for (const button of menu.children) {
    if (button.dataset.screen === name) {
      button.setAttribute('aria-current', 'page');
    } else {
      button.removeAttribute('aria-current');
    }
  }
  // 캐릭터 고르기에서는 메뉴를 숨긴다
  menu.hidden = name === 'pick';
  drawCharacter();
  if (name === 'settings') showStudyGoal();
  window.scrollTo(0, 0);
}

function pickCharacter(character) {
  state.character = character;
  save();
  showScreen('main');
}

// ---------- 설정 ----------

const goalInput = document.getElementById('study-goal');
const resetDialog = document.getElementById('reset-dialog');

function showStudyGoal() {
  goalInput.value = state.goals.studyMinutes;
  setText('goal-message', '');
}

// 쌓인 시간은 그대로 두고 새 목표로 계산한다. 이미 넘었으면 바로 보상한다
function saveStudyGoal() {
  const text = goalInput.value.trim();
  const minutes = Number(text);
  if (!/^\d+$/.test(text) || !isStudyGoal(minutes)) {
    setText('goal-message', `${MIN_STUDY_MINUTES}부터 ${MAX_STUDY_MINUTES}까지의 숫자를 적어주세요`);
    return;
  }
  catchUp();
  state.goals.studyMinutes = minutes;
  settleStudy();
  drawAll();
  showStudyGoal();
  setText('goal-message', '저장했어요');
}

function toggleDemoMode() {
  state.demoMode = !state.demoMode;
  save();
  drawSettings();
}

function addStudyTime() {
  catchUp();
  state.studySeconds += 30 * 60;
  state.studyProgress += 30 * 60;
  settleStudy();
  drawAll();
}

// 저장된 날짜(today)는 바꾸지 않는다. 내일로 바꾸면 다음에 열 때 또 비워진다
function skipDay() {
  catchUp();
  clearToday();
  save();
  drawAll();
}

function resetAll() {
  state = newState();
  studyDone = false;
  dietScene = 'search';
  foodInput.value = '';
  forgetPhotoCheck();
  save();
  resetDialog.close();
  drawAll();
  showScreen('pick');
}

// ---------- 시작 ----------

for (const pre of document.querySelectorAll('[data-art]')) {
  drawArt(pre, pre.dataset.art);
}
for (const meme of document.querySelectorAll('[data-meme]')) {
  meme.textContent = MEMES[meme.dataset.meme];
}

for (const character of Object.keys(CHARACTERS)) {
  const button = document.createElement('button');
  button.type = 'button';
  const img = document.createElement('img');
  setCharacterImage(img, character, 1);
  const name = document.createElement('span');
  name.textContent = CHARACTERS[character];
  button.append(img, name);
  button.addEventListener('click', () => pickCharacter(character));
  document.getElementById('pick-list').append(button);
}

for (const button of menu.children) {
  button.addEventListener('click', () => showScreen(button.dataset.screen));
}
document.getElementById('change-character').addEventListener('click', () => showScreen('pick'));

studyStart.addEventListener('click', startStudy);
studyStop.addEventListener('click', stopStudy);

foodInput.addEventListener('input', () => {
  // 이름을 고치기 시작하면 "목록에 없는 음식" 안내를 치운다
  if (dietScene === 'notFound') {
    dietScene = 'search';
    drawDiet();
  } else {
    drawSuggest();
  }
});
document.getElementById('food-form').addEventListener('submit', (event) => {
  event.preventDefault();
  submitFood();
});
document.getElementById('judge').addEventListener('click', judgeMeal);
document.getElementById('food-new').addEventListener('click', openAddForm);
document.getElementById('add-form').addEventListener('submit', (event) => {
  event.preventDefault();
  saveNewFood();
});
document.getElementById('add-cancel').addEventListener('click', () => {
  dietScene = 'search';
  drawDiet();
});

photoButton.addEventListener('click', () => photoInput.click());
photoInput.addEventListener('change', checkPhoto);

document.getElementById('goal-form').addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지가 새로 열리지 않게 한다
  saveStudyGoal();
});
document.getElementById('demo-switch').addEventListener('click', toggleDemoMode);
document.getElementById('demo-add').addEventListener('click', addStudyTime);
document.getElementById('demo-next-day').addEventListener('click', skipDay);
document.getElementById('reset-open').addEventListener('click', () => resetDialog.showModal());
document.getElementById('reset-cancel').addEventListener('click', () => resetDialog.close());
document.getElementById('reset-confirm').addEventListener('click', resetAll);

// 다른 탭에서 기록이 바뀌면 이 탭도 맞춘다. 예전 기록으로 덮어쓰는 일을 막는다
window.addEventListener('storage', () => {
  const mealBefore = state.meal.join('\n');
  state = load();
  // 담은 음식이 달라졌으면 예전 판정 결과를 치운다
  if (dietScene !== 'add' && state.meal.join('\n') !== mealBefore) dietScene = 'search';
  if (!state.character) forgetPhotoCheck();
  drawAll();
  if (!state.character) {
    resetDialog.close();
    showScreen('pick');
  }
});

// 화면 너비가 바뀌면 배경을 다시 그린다
window.addEventListener('resize', drawCharacter);

catchUp();
drawAll();
setInterval(catchUp, 250);
showScreen(state.character ? 'main' : 'pick');
