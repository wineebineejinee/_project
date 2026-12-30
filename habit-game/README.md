# 거지에서 재벌까지

학습, 식단, 운동 목표를 지키면 코인이 쌓이고, 내 캐릭터가 거지에서 재벌로 성장하는 습관 게임 웹앱이다.

- 학습: 타이머로 목표 시간(처음에는 60분)을 채울 때마다 200코인
- 식단: 한 끼가 700kcal 이하이고 단백질이 15g 이상이면 200코인
- 운동: 운동 관련 사진이 AI 인증을 통과하면 200코인
- 추가 보상: 세 목표를 1번씩 모두 달성할 때마다 300코인

## 노트북에서 실행하기 (Windows PowerShell)

Python 3.14가 필요하다. 아래 명령은 `habit-game` 폴더에서 실행한다.

처음 한 번만:

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
```

실행할 때마다:

```powershell
.venv\Scripts\python app.py
```

브라우저에서 **http://localhost:5000** 을 연다. 끝낼 때는 PowerShell에서 Ctrl + C를 누른다.

기록은 주소마다 따로 저장된다. `127.0.0.1:5000`이 아니라 항상 `localhost:5000`으로 연다.

## Gemini API 키 넣기

운동 사진 인증에만 쓴다. 키가 없어도 학습과 식단은 된다.

1. [Google AI Studio](https://aistudio.google.com/)에서 결제 수단을 연결하지 않고 키를 만든다.
2. `habit-game` 폴더나 그 위 폴더에 `.env` 파일을 만들고 한 줄을 적는다.

```
GEMINI_API_KEY=여기에_키를_붙여넣기
```

3. 서버를 껐다가 다시 켠다.

`.env`는 `.gitignore`에 있어서 GitHub에 올라가지 않는다. 키를 화면 코드, 채팅, 문서에 적지 않는다. 키가 알려졌다면 바로 지우고 새로 만든다.

## Vercel에 배포하기

Vercel은 GitHub에 올린 코드를 가져가 인터넷 주소로 열어 주는 서비스다. 노트북에서만 시연한다면 하지 않아도 된다. 친구들이 휴대폰으로 접속하려면 필요하다.

1. [vercel.com/new](https://vercel.com/new)에 들어가 **Continue with GitHub**로 로그인한다. 처음이면 개인용 무료 플랜인 **Hobby**를 고른다. 결제 수단은 넣지 않는다.
2. 저장소 목록에서 `_project`를 찾아 **Import**를 누른다. 보이지 않으면 GitHub 권한 설정에서 이 저장소를 Vercel에 허용한다.
3. **Root Directory** 옆의 **Edit**를 눌러 `habit-game`을 고른다. 고르지 않으면 저장소 맨 위의 Next.js 시안이 배포된다.
4. **Environment Variables**를 펼쳐 Key에 `GEMINI_API_KEY`, Value에 키를 붙여넣는다. 키는 `.env` 파일의 `=` 뒤에 있다. 종류를 고르는 칸이 있으면 Secret을 고른다.
5. **Deploy**를 누르고 끝날 때까지 기다린다. 나머지 설정은 바꾸지 않는다.
6. 프로젝트 화면의 **Domains**에 나온 대표 주소를 친구들에게 알린다. 배포할 때마다 새로 생기는 긴 주소는 로그인을 요구할 수 있으므로 알리지 않는다.
7. 휴대폰으로 대표 주소를 열어 사진 인증까지 확인한다.

**키를 넣거나 바꾼 뒤에는 꼭 다시 배포한다.** Deployments에서 맨 위 배포의 `...`를 누르고 **Redeploy**를 고른다.
연결한 뒤에는 GitHub의 `main`에 올릴 때마다 자동으로 다시 배포된다.

## 친구들에게 알릴 것

- 만 18세 이상만 쓴다.
- 올린 사진은 우리 서버에 저장하지 않지만 Vercel을 거쳐 Google로 전송된다. 무료로 쓰면 Google이 서비스 개선에 쓰고 사람이 검토할 수도 있다.
- 얼굴, 이름표, 다른 사람이 나온 사진은 올리지 않는다. 운동 앱 화면은 이름과 이동 경로를 가린다.
- 기록은 기기와 브라우저마다 따로 쌓이고, 브라우저 기록을 지우면 복구할 수 없다.

## 기본 음식 바꾸기

1. 아래 음식 자료 출처에서 CSV를 받아 `habit-game` 폴더에 `food-data.csv`로 둔다. 커서 GitHub에는 올리지 않는다.
2. `make_foods.py`의 `CHOSEN`에서 음식 이름과 식품코드를 고친다.
3. 실행하면 `public/foods.js`가 새로 만들어진다.

```powershell
.venv\Scripts\python make_foods.py food-data.csv
```

1인분 값은 자료의 100g당 값에 식품중량을 곱한 것이다. 값을 직접 지어내지 않는다.

## 파일

| 파일 | 하는 일 |
|---|---|
| `app.py` | Flask 서버. 사진을 Gemini에 전달한다 |
| `requirements.txt`, `.python-version` | 필요한 라이브러리와 Python 버전 |
| `public/index.html`, `style.css` | 화면 |
| `public/app.js` | 게임 동작. 밈 문장은 `MEMES`에 모여 있다 |
| `public/world.js` | 메인과 캐릭터 고르기의 픽셀 배경. 단계마다 다르다 |
| `public/foods.js` | 기본 음식의 1인분 열량과 단백질 |
| `make_foods.py` | 식약처 음식 자료(CSV)를 `foods.js`로 바꾸는 코드 |
| `public/images/` | 캐릭터 그림 15장 |

음식 자료 출처: 식품의약품안전처 [전국통합식품영양성분정보(음식)표준데이터](https://www.data.go.kr/data/15100070/standard.do)
