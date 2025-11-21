let beamAngle = 0;
let beamAlpha = 0;
let beamAlphaDir = 1;

let stars = [];
let quadScale = 1;
let quadDir = 1;

let arcPhase = 0;
let glowPhase = 0;

function setup() {
  let canvas=createCanvas(400, 400); // 🔥 캔버스 400×400
  canvas.parent("canvas-wrapper");


  // 기존 50개 → 그대로 유지 (범위만 확대)
  for (let i = 0; i < 50; i++) {
    stars.push({
      x: random(width),
      y: random(height / 2),
      baseBrightness: random(150, 255),
      twinkleSpeed: random(0.02, 0.05),
      colorShift: random(0.002, 0.01)
    });
  }
}

function draw() {
  background(0);

  // ============ 하단 배경 아크 ============ //
  noStroke();
  fill(5, 5, 30);
  arc(200, 480, 800, 600, PI, TWO_PI);

  noFill();
  stroke(255);
  strokeWeight(2);
  arc(200, 480, 800, 600, PI, TWO_PI);

  for (let i = 0; i < 10; i++) {
    stroke(255, 255, 255, 100 - i * 10);
    strokeWeight(2 + i * 0.5);
    arc(200, 480, 800, 600, PI, TWO_PI);
  }

  // ============ 중앙 빛나는 원 ============ //
  for (let i = 60; i < 140; i += 20) {
    fill(255, 255, 255, 20);
    ellipse(200, 180, i, i);
  }

  // ============ Glow 오브젝트 ============ //
  glowPhase += 0.05;

  let glowOrbs = [
    { x: 330, y: 100, base: 80, speed: 1.0, offset: 0 },
    { x: 310, y: 110, base: 30, speed: 1.3, offset: 1.2 },
    { x: 380, y: 60,  base: 10, speed: 1.8, offset: 2.1 }
  ];

  for (let orb of glowOrbs) {
    let p = sin(glowPhase * orb.speed + orb.offset) * 0.5 + 0.5;
    let size = orb.base * (0.85 + p * 0.25);
    let alpha = 40 + p * 120;
    noStroke();
    fill(180, 180, 255, alpha);
    ellipse(orb.x, orb.y, size, size);
  }

  // ============ 반짝이는 별 ============ //
  for (let s of stars) {
    let twinkle = sin(frameCount * s.twinkleSpeed) * 0.5 + 0.5;
    let colShift = (sin(frameCount * s.colorShift) * 0.5 + 0.5) * 255;
    stroke(colShift, colShift, 255, s.baseBrightness * twinkle);
    strokeWeight(2);
    point(s.x, s.y);
  }

  // ============ Arc Phase Animation ============ //
  arcPhase += 0.02;
  let arcAlpha = (sin(arcPhase) * 0.5 + 0.5) * 80;

  for (let i = 60; i < 120; i += 10) {
    noFill();
    stroke(255, 255, 255, arcAlpha);
    strokeWeight((i - 60) * 1.1);
    arc(200, 193, i + 40, i + 40, radians(195), radians(-15));
  }

  // ============ 광선 그라디언트 ============ //
  quadScale += 0.01 * quadDir;
  if (quadScale > 1.3 || quadScale < 0.8) quadDir *= -1;

  let cx = 200;
  let cy = 200;

  let angle = -45 * (PI / 180);
  let halfLen = 140;
  let thickness = 17;

  let x1 = cx + cos(angle) * halfLen;
  let y1 = cy + sin(angle) * halfLen;

  let x2 = cx - cos(angle) * halfLen;
  let y2 = cy - sin(angle) * halfLen;

  let px1 = cx + cos(angle + HALF_PI) * thickness;
  let py1 = cy + sin(angle + HALF_PI) * thickness;

  let px2 = cx + cos(angle - HALF_PI) * thickness;
  let py2 = cy + sin(angle - HALF_PI) * thickness;

  drawingContext.shadowBlur = 60;
  drawingContext.shadowColor = "rgba(255,255,255,0.8)";

  let grad = drawingContext.createLinearGradient(x2, y2, x1, y1);
  grad.addColorStop(0, "rgba(255,255,255,0.05)");
  grad.addColorStop(0.4, "rgba(255,255,255,0.25)");
  grad.addColorStop(1, "rgba(255,255,255,1)");
  drawingContext.fillStyle = grad;

  beginShape();
  vertex(x1, y1);
  vertex(px1, py1);
  vertex(x2, y2);
  vertex(px2, py2);
  endShape(CLOSE);

  drawingContext.shadowBlur = 0;

  // ============ 중심 회전 광선 ============ //
  let centerX = 200 + 1;
  let centerY = 183;

  beamAngle += 0.02;
  beamAlpha += beamAlphaDir * 3;

  if (beamAlpha > 255 || beamAlpha < 0) beamAlphaDir *= -1;

  function rotatingBeams(div, len) {
    for (let i = 0; i < 200; i++) {
      let a = beamAngle + (TWO_PI / div) * i;
      strokeWeight(1.2);
      stroke(255, 255, 240, beamAlpha);
      line(centerX, centerY, centerX + cos(a) * len, centerY + sin(a) * len);
    }
  }

  rotatingBeams(20, 50);
  rotatingBeams(60, 40);
  rotatingBeams(100, 50);
  rotatingBeams(100, 25);
}
