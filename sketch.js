let x, y, xStep, yStep;

function setup() {
  createCanvas(500, 500);
  x = width / 5;
  y = height / 5;
  xStep = 5;
  yStep = 3;
  fill("black");
}

function draw() {
  background("yellow");
  circle(x, y, 100);

  x += xStep;
  y += yStep;

  if (x >= width || x <= 0) xStep = -xStep;
  if (y >= height || y <= 0) yStep = -yStep;
}

