/*
* Title: Homework 3: Digital Coin Flip
* Author: Jei Lovitz
* Date: Jan 2026
* Simple Description: Displays a coin that flips between heads and tails when clicked.
* Instructions: Click the mouse to flip the coin.
*/

let coin = "HEADS";

function setup() {
  createCanvas(400, 400);
  ellipseMode(CENTER);
  textAlign(CENTER, CENTER);
  textSize(32);
}

function draw() {
  background(100, 180, 1);

  // draw coin
  fill(255);
  ellipse(200, 200, 350);

  // draw text
  fill(0);
  scale(1.5)
  text(coin, 135, 140);
}

// runs once every mouse click
function mousePressed() {
  if (random(1) < 0.5) {
    coin = "HEADS";
  } else {
    coin = "TAILS";
  }
}

