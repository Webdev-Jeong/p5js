let forearmLength = 75; //  전완근 기본 길이
let forearmOffsetY = 0; //  손 + 아령 위치 보정용 변수
let forearmLengthColor=75;


function setup() {
  let canvas=createCanvas(600, 400);
  canvas.parent("canvas-wrapper");
}

function draw() {
  background(220);

  fill(255, 198, 150);
  
  arc(320,240,40,90,radians(-20),radians(60));
  arc(280,240,40,90, PI-radians(60),PI -radians(-20));
  arc(371,270,70,30,radians(180),radians(0));
  arc(229,270,70,30,radians(180),radians(0));
  arc(430,270,50,20,radians(180),radians(0));
  arc(170,270,50,20,radians(180),radians(0));
  arc(470,270,70,100,radians(0),radians(90));
  arc(130,270,70,100,PI-radians(90),PI-radians(0));
  arc(430,320,90,30,radians(0),radians(180));
  arc(170,320,90,30,radians(0),radians(180));
  arc(360,345,80,140,radians(-20),radians(60));
  arc(240,345,80,140,PI-radians(60),PI-radians(-20));
  arc(130,220,80,220,radians(120),radians(225));
  arc(470, 220, 80, 220, radians(-45), radians(60));
  arc(125, 220, 50, 170, radians(-60), radians(70));
  arc(475, 220, 50, 170, radians(110), radians(240));
  
  //////////////////////////////////
  //  왼팔 상단 (어깨~팔꿈치)
  push();
  translate(90,160);
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(3,10);
  vertex(55,10);
  vertex(58,50);
  vertex(2,80);
  endShape(CLOSE);
  pop();
  
  // 왼팔 중간
  push();
  translate(90,210);
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(2,10);
  vertex(55,10);
  vertex(55,60);
  vertex(8,80);
  endShape(CLOSE);
  pop();
  
  // 왼팔 하단 (전완근)
  push();
  translate(120,250);
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(2,20);
  vertex(120,20);
  vertex(120, forearmLengthColor); //  전완근 길이 조절됨
  vertex(5, forearmLengthColor - 5);
  endShape(CLOSE);
  pop();

  ///////////////////////////////
  // 오른팔 상단 (어깨~팔꿈치)
  push();
  translate(540-90,160);
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(4,10);
  vertex(55,10);
  vertex(58,50);
  vertex(2,80);
  endShape(CLOSE);
  pop();
  
  // 오른팔 중간
  push();
  translate(540-90,210);
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(2,10);
  vertex(55,10);
  vertex(55,60);
  vertex(8,80);
  endShape(CLOSE);
  pop();
  
  // 오른팔 하단 (전완근)
  push();
  translate(500-120,250);
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(2,20);
  vertex(120,20);
  vertex(90, forearmLengthColor); //  전완근 길이 조절됨
  vertex(5, forearmLengthColor - 5);
  endShape(CLOSE);
  pop();
  //////////////////

  // 아래는 몸통 및 기타 구성요소 (변경 없음)
  push();
  translate(260,200);
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(1,30);
  vertex(78,30);
  vertex(76,75);
  vertex(5,75);
  endShape(CLOSE);
  pop();
  
  push();
  translate(220,240);
  beginShape();
  fill(0);
  noStroke();
  vertex(1,30);
  vertex(78,30);
  vertex(76,75);
  vertex(5,75);
  endShape(CLOSE);
  pop();
  
  push();
  translate(520-220,240);
  beginShape();
  fill(0);
  noStroke();
  vertex(1,30);
  vertex(78,30);
  vertex(76,75);
  vertex(5,75);
  endShape(CLOSE);
  pop();
  
  push();
  translate(228,220);
  beginShape();
  fill(0);
  noStroke();
  vertex(0,35);
  vertex(33,42);
  vertex(30,75);
  vertex(5,75);
  endShape(CLOSE);
  pop();
  
  push();
  translate(600 - 228, 220); 
  scale(-1, 1); 
  beginShape();
  fill(0);
  noStroke();
  vertex(0, 35);
  vertex(33, 42);
  vertex(30, 75);
  vertex(5, 75);
  endShape(CLOSE);
  pop();
  
  push();
  translate(200, 280); 
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(0, 40);
  vertex(33, 42);
  vertex(30, 75);
  vertex(5, 75);
  endShape(CLOSE);
  pop();
  
  push();
  translate(600-200, 280); 
  scale(-1, 1); 
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(0, 40);
  vertex(33, 42);
  vertex(30, 75);
  vertex(5, 75);
  endShape(CLOSE);
  pop();
  
  push();
  translate(210, 320); 
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(0, 40);
  vertex(33, 42);
  vertex(30, 75);
  vertex(2, 75);
  endShape(CLOSE);
  pop();
  
  push();
  translate(600-210, 320); 
  scale(-1, 1); 
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(0, 40);
  vertex(33, 42);
  vertex(30, 75);
  vertex(2, 75);
  endShape(CLOSE);
  pop();
  ////////////////////////////////
  stroke(0,0,0);
  fill(255, 198, 150);
  arc(120,170,55,75,radians(155),radians(25));
  arc(600-120,170,55,75,radians(155),radians(25));
  ///////////////////////////////////////
  
  //  아령 및 손 부분 (전완근 길이에 따라 y축 이동)
  push();
  let dumbellColor=color(255,0,255);
  if (mouseIsPressed){
    dumbellColor=color(0);
  }
  translate(0,5 + (forearmLength - 75) * 1.1); // 전완근 길이에 따라 이동
  fill(dumbellColor);
  
  noStroke();
  rect(50,135,130,10);
  rect(600-50-130,135,130,10);
  stroke(0);
  ellipse(60,140,10,80);
  ellipse(170,140,10,80);
  ellipse(600-60,140,10,80);
  ellipse(600-170,140,10,80);
  
  stroke(0,0,0);
  fill(255, 198, 150);
  for(let i=0; i<40; i+=10) {
    ellipse(100+i,140,10,30);
    ellipse(600-(100+i),140,10,30);
  }
  
  ellipse(140,150,10,40);
  ellipse(600-140,150,10,40);
  pop();
  // =====  팔 + 아령 + 손 부분 끝 =====
  
  fill(0);
  beginShape();
  vertex(215, 320);   
  vertex(385, 320);   
  vertex(340, 285);   
  vertex(260, 285);    
  vertex(227, 256);
  endShape(CLOSE);
  fill(0);
  beginShape();
  vertex(600-215, 320);   
  vertex(600-385, 320);   
  vertex(600-340, 285);  
  vertex(600-260, 285);    
  vertex(600-227, 256);
  endShape(CLOSE);
  
  fill(0);          
  quad(215,320,600-215,320,600-240,395,240,395);
  arc(235,305,40,110,radians(140),radians(260));
  arc(600-235,305,40,110,PI-radians(260),PI-radians(140));
  
  fill(255, 198, 150);
  arc(300,265,80,40,radians(0),radians(180));
  
  fill(255, 198, 150);
  arc(275,190,50,100,radians(100),radians(210));
  arc(325,190,50,100,PI-radians(210),PI-radians(100));
  line(265,236,290,250);
  line(335,236,310,250);
  line(290,250,310,250);
  
  push();
  translate(251, 135); 
  beginShape();
  fill(255, 198, 150);
  noStroke();
  vertex(0, 40);
  vertex(99, 40);
  vertex(78, 104);
  vertex(20, 104);
  endShape(CLOSE);
  pop();
  
  let headColor=color(0);
  if (mouseIsPressed){
    headColor=color(255,198,150);
  }
  fill(headColor);
  arc(300,176,99,80,radians(180),radians(0));
  fill(255, 198, 150);
  arc(250,195,15,25,radians(90),radians(270));
  arc(600-250,195,15,25,PI-radians(270),PI-radians(90));
  ellipse(277,193,26,12);
  ellipse(600-277,193,26,12);
  fill(0);
  circle(277,193,10);
  circle(600-277,193,10);
  line(295,196,294,220);
  line(600-295,196,600-294,220);
  
  push();
  fill(255,0,100);
  stroke(255,0,100);
  ellipse(300,235,25,5);
  pop();
  
  noFill();
  arc(292,220,8,10,radians(70),radians(250));
  arc(600-292,220,8,10,PI-radians(250),PI-radians(70));
  
  push();
  translate(210,129);
  fill(0);
  quad(50,50,78,50,82,55,45,55);
  quad(100,50,128,50,133,55,96,55);
  pop();
  
}

function keyPressed() {
  // 위/아래 화살표로 전완근 길이 조절
  if (keyCode === UP_ARROW){
    forearmLength = max(50, forearmLength - 5);
    forearmLengthColor = forearmLengthColor + 1;
  }
  if(keyCode === DOWN_ARROW){
    if (forearmLength<75){
      forearmLength = min(120, forearmLength + 5);
      forearmLengthColor =  forearmLengthColor - 1;
    }
  }
}
