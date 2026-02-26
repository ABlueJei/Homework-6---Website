/*
* Title: Project 1
* Author: Jei Lovitz
* Date: Feb 2026
* Description: Fish that follows the mouse. The Second fish along the bottom moves indepently from the user inputs.
* Instructions: Move mouse around the screen. As the mouse goes downward, it gets smaller. As the mouse goes higher, it gets bigger. Click on the screen, this will cause the fish to switch from blue to red. 
*/

// Bottom fish horizontal position
let bottomFishX = 480;

// This controls the random body shape of the bottom fish
let bottomFishShape = 1;

function setup() {
  createCanvas(600, 600);
  rectMode(CENTER);
  ellipseMode(CENTER);
}

function draw() {

  // This is the color of the water.
  background(36, 100, 163);

  // This is the code for the floor
  translate(width/2, height/2);
  noStroke();
  fill(245, 190, 88);
  rect(0, 200, 600, 200);

  // This is the code for the bubbles.
  fill(209, 239, 240);
  stroke(255);
  strokeWeight(3);

  circle(-215, -50, 2);
  circle(-230, -100, 10);
  circle(-200, -170, 20);

  circle(-156, -60, 2);
  circle(-135, -110, 10);
  circle(-105, -180, 20);

  circle(-50, 0, 2);
  circle(0, -90, 10);
  circle(-45, -160, 20);

  circle(60, 0, 2);
  circle(90, -60, 10);
  circle(80, -120, 20);

  circle(200, -25, 2);
  circle(175, -75, 10);
  circle(200, -130, 20);

  resetMatrix();

 
//This is for the mouse-fish.
  let fishSize = map(mouseY, 0, height, 1.2, 0.5);

  push();
  translate(mouseX, mouseY);
  scale(fishSize);

  noStroke();

  if (mouseIsPressed) {
    fill(200, 0, 0);
  } else {
    fill(0, 0, 200);
  }

  // Body
  ellipse(0, 0, 180, 110);

  // Tail
  triangle(80, 0, 140, 50, 140, -50);

  // Eye
  fill(255);
  ellipse(-50, -20, 35, 35);

  // Pupil
  fill(0);
  ellipse(-50, -20, 15, 15);

  pop();

  
  
  //  Bottom Swimming Fish 
  push();

  // Move fish along bottom
  translate(bottomFishX, height - 80);

  // Randomly change fish shape every second
  if (frameCount % 60 === 0) {
    bottomFishShape = random(["squished", "normal", "elongated"]);
  }

  // Make fish smaller + apply random proportions
  if (bottomFishShape === "squished") {
    scale(0.4, 0.7); // Taller / squished horizontally
  } 
  else if (bottomFishShape === "elongated") {
    scale(0.7, 0.4); // Longer / squished vertically
  } 
  else {
    scale(0.5, 0.5); // Normal small fish
  }

  noStroke();

  if (mouseIsPressed) {
    fill(200, 0, 0);
  } else {
    fill(0, 0, 200);
  }

  // Body
  ellipse(0, 0, 180, 110);

  // Tail
  triangle(80, 0, 140, 50, 140, -50);

  // Eye
  fill(255);
  ellipse(-50, -20, 35, 35);

  // Pupil
  fill(0);
  ellipse(-50, -20, 15, 15);

  pop();

  // Move bottom fish LEFT
  bottomFishX -= 2;

  // Reset when off screen
  if (bottomFishX < -100) {
    bottomFishX = width + 100;
  }
}

