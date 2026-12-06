let video;

let hairstyles = [];
let currentHair = 0;

let hairNames = [
  "The Ava",
  "The Pixie",
  "The Izzy",
  "The Ava PM",
  "The Robin",
  "The Petra",
  "The Zoe",
  "The Jasper",
  "The Rylan",
  "The Jacob",
  "The Isaac",
  "The Sid",
  "The Jo"
];

let font;
let bg;

async function setup() {
  createCanvas(600, 600);
  
  font = await loadFont("MysteryQuest-Regular.ttf");

  bg = await loadImage("bg.jpeg")

  hairstyles = [
    await loadImage("Assets/IMG_1507.PNG"),
    await loadImage("Assets/IMG_1503.PNG"),
    await loadImage("Assets/IMG_1504.PNG"),
    await loadImage("Assets/IMG_1505.PNG"),
    await loadImage("Assets/IMG_1506.PNG"),
    await loadImage("Assets/IMG_1508.PNG"),
    await loadImage("Assets/IMG_1509.PNG"),
    await loadImage("Assets/IMG_1510.PNG"),
    await loadImage("Assets/IMG_1511.PNG"),
    await loadImage("Assets/IMG_1512.PNG"),
    await loadImage("Assets/IMG_1513.PNG"),
    await loadImage("Assets/IMG_1514.PNG"),
    await loadImage("Assets/IMG_1515.PNG")
  ];

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
}

function draw() {
  background(220);
  image(bg, 0, 0, width, height);

  drawFace();
  drawHair();
  drawArrows();

  fill(206, 48, 148);
  noStroke();
  textAlign(CENTER, CENTER);
  textFont(font);
  textSize(22);

  textSize(25);
  text(hairNames[currentHair], width / 2, height - 55);

  textSize(16);
  text(
    (currentHair + 1) + " / " + hairstyles.length,
    width / 2,
    height - 25
  );
}

function drawFace() {
  push();

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.ellipse(
    width / 2,
    height / 2 - 10,
    110,
    145,
    0,
    0,
    TWO_PI
  );
  drawingContext.clip();

  translate(width / 2, height / 2 - 10);
  scale(-1, 1);

  image(video, -400, -300, 800, 600);

  drawingContext.restore();

  pop();
}

function drawHair() {
  push();
  imageMode(CENTER);

  let hair = hairstyles[currentHair];

  let x = width / 2;
  let y = height / 2;
  let hairWidth = 400;

  // pink curly
  if (currentHair == 0) {
    x = width / 2 + 10;
    y = height / 2 + 30;
    hairWidth = 620;
  }
  
  // blue bob
  if (currentHair == 1) {
    x = width / 2;
    y = height / 2;
    hairWidth = 520;
  }

  // red long
  if (currentHair == 2) {
    x = width / 2 + 8;
    y = height / 2 + 50;
    hairWidth = 600;
  }

  // green mullet
  if (currentHair == 3) {
    x = width / 2;
    y = height / 2;
    hairWidth = 500;
  }

  // pruple bixie
  if (currentHair == 4) {
    x = width / 2 + 10;
    y = height / 2 + 10;
    hairWidth = 470;
  }

  // yellow w clip
  if (currentHair == 5) {
    x = width / 2 + 10;
    y = height / 2 + 10;
    hairWidth = 530;
  }

  // teal pony tail
  if (currentHair == 6) {
    x = width / 2 - 15;
    y = height / 2 - 70;
    hairWidth = 450;
  }

  // orange hair
  if (currentHair == 7) {
    x = width / 2;
    y = height / 2 - 40;
    hairWidth = 420;
  }

  // purple mullet
  if (currentHair == 8) {
    x = width / 2;
    y = height / 2 - 30;
    hairWidth = 500;
  }

  // blue mod
  if (currentHair == 9) {
    x = width / 2;
    y = height / 2 - 60;
    hairWidth = 400;
  }

  // pink spike
  if (currentHair == 10) {
    x = width / 2;
    y = height / 2 - 70;
    hairWidth = 450;
  }

  // pink middle part
  if (currentHair == 11) {
    x = width / 2 - 10;
    y = height / 2 - 10;
    hairWidth = 450;
  }

  // green short
  if (currentHair == 12) {
    x = width / 2;
    y = height / 2 - 50;
    hairWidth = 400;
  }

  let hairHeight = hairWidth * hair.height / hair.width;

  image(hair, x, y, hairWidth, hairHeight);

  pop();
}

function drawArrows() {
  noStroke();
  fill(255);

  rect(35, height / 2 - 22, 55, 45, 5);
  rect(width - 90, height / 2 - 22, 55, 45, 5);

  fill(245, 178, 197);
  triangle(
    70, height / 2 - 10,
    52, height / 2,
    70, height / 2 + 10
  );

  triangle(
    width - 70, height / 2 - 10,
    width - 52, height / 2,
    width - 70, height / 2 + 10
  );
}

function mousePressed() {
  if (mouseX > 35 && mouseX < 90 &&
      mouseY > height / 2 - 22 &&
      mouseY < height / 2 + 23) {

    currentHair--;

    if (currentHair < 0) {
      currentHair = hairstyles.length - 1;
    }
  }

  if (mouseX > width - 90 && mouseX < width - 35 &&
      mouseY > height / 2 - 22 &&
      mouseY < height / 2 + 23) {

    currentHair++;

    if (currentHair >= hairstyles.length) {
      currentHair = 0;
    }
  }
}