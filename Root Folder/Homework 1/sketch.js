/*
* Title: Homework 1 - Landscape of Code
* Author: Jei Lovitz
* Date:  Jan 2026 
* Simple Description: The code creates 2 trees, a sun, and clouds in the background.
* Instructions: Hit the perform code button. 
*/

function setup() {
  createCanvas(400, 400);
  rectMode(CENTER); // Centers everything to the origin.
}
 

function draw () {
  
background(142, 186, 220); // Adds color to the sky
  translate (width/2,height/2); // origin is set to the canvas center
  noStroke();// Removes the outline
    fill(18, 75, 9); // Adds Color to the floor
    rect(0,150, 400, 100); // First 2 deal with (x,y), the second are width and height. This is also the ground.

  
// Code for Sun Below
  fill(249, 255, 43);
  stroke(200, 171);
  strokeWeight(15);
  circle(-80, -80, 100);
  
// Code for Clouds Below
  ellipseMode (CENTER)
  noStroke ()
  fill(255); // White
  push(); // starts the state
  scale(5);
  ellipse(-30,-10, 20, 14); 
// Top Cloud
  ellipse(-25,-0, 20,16);
// Middle Cloud
  ellipse(-22,-8, 20, 17);
// Bottom
  pop(); // ends it. This way, it won't effect the treetop. 
  
function drawEllipse(x,y) {
  ellipseMode (CENTER)
  noStroke()
  fill(255)
  ellipse(x, y+20)
}
  
// Code for the Trees Below
  push();
  translate(-100, 100); // move first tree to position
  drawTree();
  pop();

  push();
  translate(100, 100); // move second tree to the right
  drawTree();
  pop();
}

// Function to draw a tree
function drawTree() {
  // This is the trunk
  rectMode(CENTER);
  noStroke();
  fill(91, 31, 10); // This is brown
  rect(0, 50, 40, 70); // Connected at the base of the bottom layer

  // Tree top
  push();
  translate(-75, -90); // shift top above the trunk
  scale(1.5);        // make it bigger
  fill(35, 181, 59); // This is green

  // Bottom layer
  triangle(-10, 75, 50, 10, 110, 75);
  // Middle layer
  triangle(0, 45, 50, -10, 100, 45);
  // Top layer
  triangle(10, 20, 50, -40, 90, 20);

  pop();
  


  
}
//End of Homework