// 메인과 캐릭터 고르기 화면의 픽셀 세계를 그린다. 단계마다 색과 풍경이 다르다. (규칙은 docs/design.md)
// 한 칸은 4픽셀이다. 작은 캔버스에 그리고 style.css에서 흐려지지 않게 키운다.

const WORLD_CELL = 4;
const WORLD_GROUND = 9; // 벽돌 땅의 높이 (칸)

// sky 하늘, far 먼 언덕, near 가까운 언덕, light 언덕의 밝은 줄,
// cloud 구름 그림자, top 땅 윗면, brick 벽돌, line 벽돌 사이
const WORLDS = {
  1: { sky: '#3b3e4c', far: '#474b5c', top: '#8a90a6', brick: '#5f6780', line: '#2a2d39' },
  2: { sky: '#7cc8ff', far: '#8fdc9a', near: '#4fb95a', light: '#b5ecb8', cloud: '#cfe9ff', top: '#5cb84a', brick: '#c96a3a', line: '#7d3a1c' },
  3: { sky: '#2b66de', far: '#4a82ee', near: '#1c479f', cloud: '#cfe9ff', top: '#b9c6dc', brick: '#6f7f9f', line: '#33415f' },
  4: { sky: '#86d672', far: '#6cc462', near: '#2f9950', light: '#b5ecb8', cloud: '#cfe9ff', top: '#2f9950', brick: '#b9703c', line: '#6d3a18' },
  5: { sky: '#ffcb3d', far: '#ffb52e', near: '#e88a1c', light: '#ffd974', cloud: '#ffe9a3', top: '#fff3b8', brick: '#e09a1e', line: '#8a4f08' },
};

function drawWorld(canvas, stage) {
  // 화면이 숨겨져 있으면 크기가 0이다. 보일 때 다시 부른다
  if (canvas.clientWidth === 0) return;
  const key = `${stage}/${canvas.clientWidth}/${canvas.clientHeight}`;
  if (canvas.dataset.drawn === key) return;
  canvas.dataset.drawn = key;

  const color = WORLDS[stage];
  const width = canvas.width = Math.ceil(canvas.clientWidth / WORLD_CELL);
  const height = canvas.height = Math.ceil(canvas.clientHeight / WORLD_CELL);
  const ground = height - WORLD_GROUND;
  const pen = canvas.getContext('2d');

  function box(fill, x, y, w, h) {
    pen.fillStyle = fill;
    pen.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function bricks(x, y, w, h, fill, line) {
    box(fill, x, y, w, h);
    for (let row = 0; row * 4 < h; row++) {
      box(line, x, y + row * 4 + 3, w, 1);
      for (let col = (row % 2) * 4; col < w; col += 8) box(line, x + col, y + row * 4, 1, 3);
    }
  }
  function hill(center, half, tall, fill, light) {
    for (let y = 0; y < tall; y++) {
      const w = half * Math.sqrt(1 - ((tall - y) / tall) ** 2);
      box(fill, center - w, ground - tall + y, w * 2, 1);
      if (y > 2 && y < tall * 0.6) box(light, center - w + 2, ground - tall + y, 2, 1);
    }
  }
  function cloud(x, y) {
    box('#ffffff', x + 4, y, 8, 3);
    box('#ffffff', x + 2, y + 2, 15, 3);
    box('#ffffff', x, y + 5, 20, 4);
    box(color.cloud, x, y + 8, 20, 1);
  }
  function building(x, w, tall, fill) {
    const top = ground - tall;
    box(fill, x, top, w, tall);
    for (let y = top + 3; y < ground - 3; y += 5) {
      for (let dx = 2; dx < w - 2; dx += 4) box('#ffe38a', x + dx, y, 2, 2);
    }
  }
  function tree(x) {
    box('#7a4a22', x - 1, ground - 12, 3, 12);
    box('#1f7a3e', x - 7, ground - 22, 15, 8);
    box('#5cc873', x - 5, ground - 21, 3, 2);
    box('#1f7a3e', x - 5, ground - 26, 11, 5);
    box('#5cc873', x - 3, ground - 25, 3, 2);
  }
  function castle(x) {
    for (const [dx, tall, w] of [[0, 0.55, 7], [7, 0.39, 12], [19, 0.55, 7]]) {
      const top = ground - ground * tall;
      box('#fff3b8', x + dx, top, w, ground * tall);
      for (let i = 0; i < w; i += 3) box('#fff3b8', x + dx + i, top - 2, 2, 2);
    }
    box('#c9791a', x + 11, ground - 7, 4, 7);
    box('#c9791a', x + 2, ground - ground * 0.3, 2, 4);
    box('#c9791a', x + 22, ground - ground * 0.3, 2, 4);
  }

  box(color.sky, 0, 0, width, height);
  if (stage === 1) {
    for (const [x, y] of [[0.08, 0.3], [0.7, 0.22], [0.3, 0.62], [0.82, 0.6]]) {
      bricks(x * width, y * ground, 16, 8, color.far, color.sky);
    }
    bricks(0, 0, width, 6, color.brick, color.line);
  } else {
    if (stage !== 4) cloud(width * 0.06, ground * 0.12);
    cloud(width * 0.62, ground * 0.27);
  }
  if (stage === 3) {
    [[0.02, 16, 0.4], [0.2, 12, 0.53], [0.36, 14, 0.34], [0.62, 13, 0.46], [0.8, 18, 0.59]]
      .forEach(([x, w, tall], i) => building(x * width, w, ground * tall, i % 2 ? color.near : color.far));
  }
  if (stage === 2 || stage >= 4) {
    hill(width * 0.2, width * 0.2, ground * 0.42, color.far, color.light);
    hill(width * 0.82, width * 0.26, ground * 0.32, color.far, color.light);
    if (stage === 5) castle(width * 0.72);
    if (stage === 4) [0.07, 0.42, 0.93].forEach((x) => tree(width * x));
    hill(width * 0.02, width * 0.1, 8, color.near, color.far);
    hill(width * 0.52, width * 0.13, 10, color.near, color.far);
  }

  bricks(0, ground, width, WORLD_GROUND, color.brick, color.line);
  box(color.top, 0, ground, width, 3);
  for (let x = 0; x < width; x += 6) box(color.top, x, ground + 3, 3, 1);
  box(color.line, 0, ground - 1, width, 1);
}
