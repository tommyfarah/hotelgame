var bgred = 220;
var bggreen = 220;
var bgblue = 220;
var score = 0;

var doorx = 240;
var doory = 280;

var disToBall;

var doorSize = 60;

var difficulty = 10;

function preload(){
  exterior = loadImage('exterior.jpg');
  indoor = loadImage('atrium.jpg');
  room = loadImage('hyattregencysforoom.jpg');
  ballroom = loadImage('ballroom.jpg');
}

function setup() {
createCanvas (400, 400);
textAlign(CENTER);
imageMode(CENTER);
}


function draw() {
frameRate(10);
background(bgred, bggreen, bgblue);

//disToBall = dist (ballx, bally, mouseX, mouseY);

//text('score:' + score, width/2, 40);
//text('mouseX' + mouseX, 40, 40);
//text('mouseY' + mouseY, 40, 80);
//text('distance' + disToBall, 100, 120);


rectMode(CENTER);
  if (score == 0) {
  image (exterior, width/2, width/2, 400, 400);
  textSize(20);
  textAlign(CENTER);
  fill(255, 255, 255);
  text('Welcome to the Hyatt Regency', width/2, 50);
  text('San Francisco Airport', width/2, 80);
  stroke(255,85,0);
  noFill();
  rect (doorx, doory, doorSize, doorSize);
} else if (score == 1) {
 image (indoor, width/2 + random(10), width/2 + random(10), 400, 400);
 doorx =50;
 doory = 100;
rect (doorx, doory, doorSize, doorSize);
} else if (score >=2) {
  image (room, width/2, width/2, 400, 400);
  textSize(20);
  textAlign(CENTER);
  fill(0, 183, 255);
  text('Congratulations', width/2, 50);
  text('you found your room', width/2, 80);
  text('enjoy the view of the Bay', width/2, 110);
}
}

function mousePressed () {
 if (mouseX> doorx - doorSize/2 && mouseX< doorx + doorSize/2 && mouseY > doory - doorSize/2 && mouseY< doory+ doorSize/2){
   score = score +1;
}
}
