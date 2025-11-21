function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("canvas-wrapper");
}

function draw() {
  background(0);
  
  noStroke();
  fill(5, 5, 30);
  arc(width/2, height*1.2, width*2, height*1.5, PI, TWO_PI);
  
  noFill();
  stroke(255);
  strokeWeight(2);
  arc(width/2, height*1.2, width*2, height*1.5, PI, TWO_PI);
  
  for (let i = 0; i < 10; i++) {
    stroke(255, 255, 255, 100 - i*10);
    strokeWeight(2 + i*0.5);
    noFill();
    arc(width/2, height*1.2, width*2, height*1.5, PI, TWO_PI);
  }
  
  for(let i=60; i<140; i+=20){
    fill(255, 255, 255, 20);
    ellipse(width/2, 180, i, i);
  }
  
  for(let i=60; i<120; i+=10){
    noFill();
    stroke(255,255,255, 40);
    strokeWeight(i-60);
    arc(200, 193, i+40, i+40, radians(195),radians(-15));
  } 
  
  noStroke();
  fill(255);
  quad(50,270,180,190,300,120,220,175);
  
  noStroke();
  fill(180, 180, 255, 50);
  ellipse(330, 100, 80, 80);
  
  stroke(255,255,255,60);
  strokeWeight(1);
  fill(150, 150, 220, 80);
  ellipse(310, 110, 30, 30);
  ellipse(380, 60, 10, 10);
  
  stroke(255,255,255,200);
  strokeWeight(4);
  for(let i=0; i<30; i++){
    let x = random(width);
    let y = random((height/2)-10);
    point(x, y);
  }
  noLoop();
  
  let centerX = (width / 2)+1;
  let centerY = 183;
  for (let i = 0; i < 200; i++) {
    let angle = (radians(360) / 20) * i;
    let len = 50;
    strokeWeight(0.8);
    stroke(255, 255, 240, 200);
    line(centerX, centerY, centerX + cos(angle) * len, centerY + sin(angle) * len);
  }
  
  for (let i = 0; i < 200; i++) {
    let angle = (radians(360) / 60) * i;
    let len = 40;
    strokeWeight(0.8);
    stroke(255, 255, 240, 200);
    line(centerX, centerY, centerX + cos(angle) * len, centerY + sin(angle) * len);
  }
  
  for (let i = 0; i < 200; i++) {
    let angle = (radians(360) / 100) * i;
    let len = 50;
    strokeWeight(0.8);
    stroke(255, 255, 240, 200);
    line(centerX, centerY, centerX + cos(angle) * len, centerY + sin(angle) * len);
  }
  
  for (let i = 0; i < 200; i++) {
    let angle = (radians(360) / 100) * i;
    let len = 25;
    strokeWeight(0.8);
    stroke(255, 255, 240, 200);
    line(centerX, centerY, centerX + cos(angle) * len, centerY + sin(angle) * len);
  }
}
