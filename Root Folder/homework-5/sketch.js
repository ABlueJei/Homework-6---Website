let numDots = 400; // Controls number of dots

function setup() {
  createCanvas(600, 600);
  noStroke();
  generateDots();
}

function draw() {
  // draw() stays empty because we only redraw when needed
}

function generateDots() {
  // Background color randomized within blue range
  background(random(150, 20), random(200, 20), 200);

  for (let i = 0; i < numDots; i++) {
    
    // Random position
    let x = random(width);
    let y = random(height);
    
    // Random size
    let size = random(10, 35);
    
    // Random color within cool-toned palette
    let r = random(100, 120);
    let g = random(10, 180);
    let b = random(180, 255);
    let alpha = random(120, 220); // Transparency for layering
    
    fill(r, g, b, alpha);
    
    circle(x, y, size);
  }
}

// This allows it to regenerate without clicks auto-refresh
function mousePressed() {
  generateDots();
}
