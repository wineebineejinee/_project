"""식약처 음식 자료(CSV)를 public/foods.js로 바꾼다. 음식을 바꿀 때만 노트북에서 실행한다.

실행: python make_foods.py food-data.csv

원본 값은 100g 기준이므로 1인분 중량("식품중량")을 곱해 1인분 값으로 바꾼다.
예) 가지나물 36kcal x 50g / 100 = 18kcal
값을 지어내지 않는다. 자료에 없거나 중량을 알 수 없는 음식은 빼고 알린다.
"""

import csv
import io
import re
import sys
from decimal import ROUND_HALF_UP, Decimal
from pathlib import Path

OUT = Path(__file__).resolve().parent / "public" / "foods.js"

# (화면에 보일 이름, 자료의 식품코드)
# 같은 음식도 급식, 외식처럼 여러 값이 있어서 이름이 아니라 코드로 고른다.
# 1인분 중량이 분명한 "가정식(분석 함량)" 값을 쓴다. 가래떡만 PRD에 적힌 값(외식 분석)이다.
CHOSEN = [
    ("가래떡", "D302-053000000-0001"),
    ("가자미구이", "D108-352000000-0001"),
    ("가지나물", "D113-567000000-0001"),
    ("잡곡밥", "D101-032000000-0001"),
    ("현미밥", "D101-050000000-0001"),
    ("비빔밥", "D101-018000000-0001"),
    ("김밥", "D101-007000000-0001"),
    ("김치볶음밥", "D101-017070000-0001"),
    ("카레라이스", "D101-044000000-0001"),
    ("라면", "D103-148000000-0001"),
    ("자장면", "D103-168000000-0001"),
    ("칼국수", "D103-174000000-0001"),
    ("떡볶이", "D110-467000000-0001"),
    ("된장찌개", "D106-275000000-0001"),
    ("돼지고기김치찌개", "D106-266100000-0001"),
    ("미역국", "D105-223000000-0001"),
    ("삼계탕", "D105-228000000-0001"),
    ("소불고기", "D108-386000000-0001"),
    ("제육볶음", "D110-465000000-0001"),
    ("닭볶음탕", "D111-514000000-0001"),
    ("삼겹살구이", "D108-382000000-0001"),
    ("고등어구이", "D108-357110000-0001"),
    ("달걀말이", "D109-416000000-0001"),
    ("달걀후라이", "D109-417000000-0001"),
    ("두부부침", "D109-419000000-0001"),
    ("콩나물무침", "D113-597000000-0001"),
    ("시금치나물", "D113-586000000-0001"),
    ("깍두기", "D115-665000000-0001"),
    ("햄버거", "D102-123000000-0001"),
    ("참치샐러드", "D114-640310000-0001"),
]


def read_rows(path):
    """포털에서 받은 파일은 EUC-KR이고, 다시 저장한 파일은 UTF-8일 수 있다."""
    data = Path(path).read_bytes()
    try:
        text = data.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = data.decode("cp949")
    return {row["식품코드"]: row for row in csv.DictReader(io.StringIO(text))}


def per_serving(row):
    """1인분 (열량, 단백질). 알 수 없으면 None을 돌려준다."""
    base = re.fullmatch(r"(\d+)(g|ml)", row["영양성분함량기준량"].strip())
    serving = re.fullmatch(r"(\d+(?:\.\d+)?)(g|ml)", row["식품중량"].strip())
    kcal, protein = row["에너지(kcal)"].strip(), row["단백질(g)"].strip()
    if not base or not serving or base[2] != serving[2] or not kcal or not protein:
        return None
    times = Decimal(serving[1]) / Decimal(base[1])
    # 0.5는 올린다. 열량은 정수, 단백질은 소수 첫째 자리까지 적는다
    return (
        (Decimal(kcal) * times).quantize(Decimal("1"), ROUND_HALF_UP),
        (Decimal(protein) * times).quantize(Decimal("0.1"), ROUND_HALF_UP),
    )


def main():
    if len(sys.argv) != 2:
        sys.exit("실행 방법: python make_foods.py food-data.csv")
    rows = read_rows(sys.argv[1])
    lines, skipped = [], []
    for name, code in CHOSEN:
        values = per_serving(rows[code]) if code in rows else None
        if values is None:
            skipped.append(name)
            continue
        lines.append(f"  {{ name: '{name}', kcal: {values[0]}, protein: {values[1]} }},")

    OUT.write_text(
        "// 기본 음식 목록. 모두 1인분 기준이다. (kcal: 열량, protein: 단백질 g)\n"
        "// 자료 출처: 식품의약품안전처 전국통합식품영양성분정보(음식)표준데이터\n"
        "// make_foods.py가 만든 파일이다. 음식을 바꾸려면 make_foods.py를 고치고 다시 실행한다.\n\n"
        "const FOODS = [\n" + "\n".join(lines) + "\n];\n",
        encoding="utf-8",
        newline="\n",
    )
    print(f"음식 {len(lines)}개를 {OUT.name}에 적었다")
    if skipped:
        print("자료에 없거나 1인분 양을 알 수 없어 뺀 음식:", ", ".join(skipped))


if __name__ == "__main__":
    main()
