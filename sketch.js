let bubbles = [];
let lastDuplication;
let duplicationInterval = 300;
let angle = 0;
let maxDuplications = 200;
let duplicationCount = 0;
let branchCount;
let activeBranches;
let restartTimer;
let shrinking = false;
let fading = false;
let reducing = false;
let firstBubbleAppeared = false;
let firstBubbleStartTime;
let firstDuplicationDelay = 3000;
let firstThreeSlower = true;

function setup() {
  createCanvas(900, 900, WEBGL);
  resetSimulation();
}

function draw() {
  background(0);
  rotateY(angle);
  angle += 0.02;

  if (firstBubbleAppeared && millis() - firstBubbleStartTime < 500) {
    let progress = (millis() - firstBubbleStartTime) / 500;
    if (bubbles.length > 0) {
      bubbles[0].size = 10 * progress; // Smooth scaling of first bubble
    }
  }

  for (let i = 0; i < bubbles.length; i += 1) {
    let bubble = bubbles[i];
    push();
    translate(bubble.x, bubble.y, bubble.z);
    fill(bubble.color[0], bubble.color[1], bubble.color[2], bubble.transparency);
    noStroke();
    sphere(bubble.size);
    pop();
  }

  if (firstBubbleAppeared && millis() - firstBubbleStartTime > firstDuplicationDelay) {
    let adjustedInterval = firstThreeSlower && duplicationCount < 3 ? duplicationInterval * 1.5 : duplicationInterval;
    if (millis() - lastDuplication > adjustedInterval && duplicationCount < maxDuplications) {
      duplicateBubbles();
      lastDuplication = millis();
      duplicationCount++;
      if (duplicationCount >= 3) {
        firstThreeSlower = false;
      }
    }
  }
  
  if (duplicationCount >= maxDuplications && restartTimer === undefined) {
    restartTimer = millis() + 10000;
    setTimeout(startColorLoss, 6000);
    setTimeout(startReducing, 4000);
    setTimeout(startFading, 9000);
  }
  
  if (shrinking) {
    for (let bubble of bubbles) {
      bubble.color = bubble.color.map(c => max(c - 2, 50));
    }
  }
  
  if (reducing) {
    for (let bubble of bubbles) {
      bubble.size *= 0.98;
    }
  }
  
  if (fading) {
    for (let bubble of bubbles) {
      bubble.transparency = max(bubble.transparency - 5, 0);
    }
  }
  
  if (restartTimer !== undefined && millis() > restartTimer) {
    resetSimulation();
  }
}

function startColorLoss() {
  shrinking = true;
}

function startReducing() {
  reducing = true;
}

function startFading() {
  fading = true;
}

function resetSimulation() {
  duplicationCount = 0;
  lastDuplication = millis();
  branchCount = Math.floor(random(1, 3));
  activeBranches = Array(branchCount).fill(true);
  restartTimer = undefined;
  shrinking = false;
  reducing = false;
  fading = false;
  firstBubbleAppeared = false;
  bubbles = [];
  setTimeout(() => {
    firstBubbleAppeared = true;
    firstBubbleStartTime = millis();
    let baseColor = [random(255), random(255), random(255)];
    bubbles.push({ x: 0, y: 0, z: 0, size: 0, color: baseColor, transparency: 120, active: true, branch: Math.floor(random(branchCount)) });
  }, 500);
}

function duplicateBubbles() {
  let newBubbles = [];
  for (let bubble of bubbles) {
    if (!bubble.active) continue;
    
     if (duplicationCount >= 3 && random(1) < 0.1) {
      bubble.active = false;
      continue;
    }
    
    if (duplicationCount >= 5 && random(1) < 0.18) {
      bubble.active = false;
      continue;
    }
    
    if (duplicationCount >= 10 && random(1) < 0.05) {
      bubble.active = false;
      continue;
    }
    
    if (duplicationCount >= 20 && random(1) < 0.15) {
      bubble.active = false;
      continue;
    }
    
    if (duplicationCount >= 25 && random(1) < 0.02) {
      bubble.active = false;
      continue;
    }
   
    if (duplicationCount >= 30 && random(1) < 0.07) {
      bubble.active = false;
      continue;
    }
   
    if (duplicationCount >= 35 && random(1) < 0.003) {
      bubble.active = false;
      continue;
    }
    
    if (duplicationCount >= 40 && random(1) < 0.01) {
      bubble.active = false;
      continue;
    }
   
    if (duplicationCount >= 45 && random(1) < 0.000000001) {
      bubble.active = false;
      continue;
    }
    
    if (!activeBranches[bubble.branch]) continue;
    
    let foundSpot = false;
    let attempts = 0;
    while (!foundSpot && attempts < 3) {
      let offsetX = random([-5, 5]);
      let offsetY = random([-5, 5]);
      let offsetZ = random([-5, 5]);
      
      let newPos = { x: bubble.x + offsetX, y: bubble.y + offsetY, z: bubble.z + offsetZ };
      
      if (!bubbles.some(b => dist(b.x, b.y, b.z, newPos.x, newPos.y, newPos.z) < 5)) {
        let newBubble = {
          x: newPos.x,
          y: newPos.y,
          z: newPos.z,
          size: bubble.size,
          color: bubble.color,
          transparency: bubble.transparency,
          active: true,
          branch: bubble.branch
        };
        
        if (random(1) < 0.15) {
          newBubble.color = mutateColor(bubble.color);
        }
        
        if (random(1) < 0.2) {
          newBubble.transparency = constrain(bubble.transparency + random([-50, 50]), 50, 255);
        }
        
        if (random(1) < 0.05) {
          newBubble.size = constrain(bubble.size + random([-2, 2]), 3, 7);
        }
        
        newBubbles.push(newBubble);
        foundSpot = true;
      }
      attempts++;
    }
  }
  bubbles = bubbles.concat(newBubbles);
}

function mutateColor(color) {
  return [
    constrain(color[0] + random(-20, 20), 0, 255),
    constrain(color[1] + random(-20, 20), 0, 255),
    constrain(color[2] + random(-20, 20), 0, 255)
  ];
}