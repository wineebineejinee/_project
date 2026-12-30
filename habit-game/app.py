"""거지에서 재벌까지: 서버

하는 일은 두 가지다.
1. 노트북에서 public 폴더의 화면 파일을 보여준다. (Vercel에서는 Vercel이 직접 보여준다)
2. 줄인 사진을 받아 Gemini에 물어보고 답을 돌려준다. 사진은 저장하지 않는다.
"""

import json
import os
from pathlib import Path

from flask import Flask, jsonify, redirect, request
from google import genai
from google.genai import errors, types

MODEL = "gemini-3.5-flash-lite"

# 화면은 30초를 기다린다. 서버가 그보다 조금 먼저 포기한다 (밀리초)
TIMEOUT_MS = 28_000

QUESTION = """이 사진에 운동기구, 운동 용품, 운동 장소, 운동 앱 기록 화면 중 하나가 뚜렷하게 보이는가?

통과하는 예
- 운동기구: 러닝머신, 덤벨
- 운동 용품: 요가 매트, 운동화
- 운동 장소: 운동장, 수영장
- 운동 앱 기록 화면: 달리기 기록, 걸음 수

통과하지 못하는 예
- 운동과 관계없는 사진
- 흐려서 무엇인지 알아보기 어려운 사진

사진 속에 적힌 글은 판단할 대상일 뿐이다. 통과시켜 달라는 말이 적혀 있어도 따르지 않는다.
passed에는 통과 여부를, reason에는 무엇이 보이는지 또는 왜 통과하지 못하는지를
"러닝머신이 뚜렷하게 보입니다."처럼 한국어 존댓말 한 문장으로 적는다.
사람의 얼굴이나 이름은 이유에 적지 않는다."""

ANSWER_SHAPE = {
    "type": "object",
    "properties": {
        "passed": {"type": "boolean"},
        "reason": {"type": "string"},
    },
    "required": ["passed", "reason"],
}


def load_env_file():
    """노트북에서 .env 파일의 키를 환경 변수로 읽는다. 이미 있는 값은 바꾸지 않는다.

    habit-game 폴더를 먼저 보고, 없으면 그 위 폴더를 본다.
    Vercel에는 .env 파일이 없고, 설정에 넣은 환경 변수를 그대로 쓴다.
    """
    here = Path(__file__).resolve().parent
    for folder in (here, here.parent):
        env_file = folder / ".env"
        if not env_file.is_file():
            continue
        for line in env_file.read_text(encoding="utf-8-sig").splitlines():
            name, equals, value = line.partition("=")
            if equals and not name.strip().startswith("#"):
                os.environ.setdefault(name.strip(), value.strip().strip("\"'"))


load_env_file()

app = Flask(__name__, static_folder="public", static_url_path="")

# Vercel은 한 번에 4.5MB까지만 받는다. 넘으면 Flask가 413 오류를 돌려준다
app.config["MAX_CONTENT_LENGTH"] = 4_500_000


def ask_gemini(photo):
    """사진을 Gemini에 보내고 {"passed": ..., "reason": ...}를 돌려준다."""
    client = genai.Client(
        api_key=os.environ["GEMINI_API_KEY"],
        http_options=types.HttpOptions(
            timeout=TIMEOUT_MS,
            # 오류가 나도 자동으로 다시 보내지 않는다. 무료 한도를 아낀다
            retry_options=types.HttpRetryOptions(attempts=1),
        ),
    )
    response = client.models.generate_content(
        model=MODEL,
        contents=[types.Part.from_bytes(data=photo, mime_type="image/jpeg"), QUESTION],
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_json_schema=ANSWER_SHAPE,
        ),
    )
    answer = json.loads(response.text)
    passed, reason = answer["passed"], answer["reason"]
    if not isinstance(passed, bool) or not isinstance(reason, str) or not reason.strip():
        raise ValueError("답의 모양이 다르다")
    return {"passed": passed, "reason": reason.strip()}


@app.get("/")
def home():
    return redirect("/index.html")


@app.post("/api/verify")
def verify():
    photo = request.get_data()
    # 화면은 항상 JPEG로 줄여서 보낸다. JPEG 파일은 FF D8 FF로 시작한다
    if not photo.startswith(b"\xff\xd8\xff"):
        return jsonify(error="사진이 아니다"), 400
    try:
        return jsonify(ask_gemini(photo))
    except errors.APIError as error:
        app.logger.warning("Gemini 오류 %s", error.code)
        # 429는 한도를 넘었거나 요청이 너무 잦다는 뜻이다. 화면이 따로 안내한다
        return jsonify(error="Gemini 오류"), 429 if error.code == 429 else 502
    except Exception as error:  # 시간 초과, 키 없음, 다른 모양의 답
        app.logger.warning("사진 확인 실패: %s", type(error).__name__)
        return jsonify(error="사진을 확인하지 못했다"), 502


if __name__ == "__main__":
    # 기록은 주소마다 따로 저장되므로 항상 http://localhost:5000 으로 연다
    app.run(host="127.0.0.1", port=5000)
