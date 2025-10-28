let pupilSize = 8;
let grow = 0.4;
let faceColor = 0;

function setup() {
  createCanvas(400, 600);
}

function draw() {
  background(150, 200, 255);

  faceColor = faceColor + 1;
  if (faceColor > 255) {
    faceColor = 0;
  }

  // face
  fill(faceColor, 200, 150);
  ellipse(200, 300, 260, 300);

  //horns
  push();
  fill(200, 50, 50);
  translate(120, 160);
  rotate(radians(-30));
  rect(-10, -70, 25, 70);
  pop();

  push();
  fill(200, 50, 50);
  translate(280, 160);
  rotate(radians(30));
  rect(-15, -70, 25, 70);
  pop();

  // eyes
  fill(255);
  ellipse(150, 270, 65, 55);
  ellipse(250, 270, 65, 55);

  // animation in pupils
  pupilSize = pupilSize + grow;
  if (pupilSize > 28 || pupilSize < 5) {
    grow = grow * -1;
  }

  fill(0);
  ellipse(150, 270, pupilSize, pupilSize);
  ellipse(250, 270, pupilSize, pupilSize);

  // mouth
  fill(50, 0, 0);
  rect(150, 360, 100, 40, 10);

  // teeth
  stroke(255);
  strokeWeight(3);
  line(175, 360, 175, 400);
  line(225, 360, 225, 400);
  noStroke();

  // ground
  fill(30, 140, 60);
  rect(0, 520, 400, 80);
}