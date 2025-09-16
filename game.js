const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

// Game objects
const paddleWidth = 100, paddleHeight = 20;
let paddleX = (canvas.width - paddleWidth) / 2;
const paddleY = canvas.height - 30;

const ballRadius = 15;
let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let ballDX = 4, ballDY = -3;

let rightPressed = false, leftPressed = false;
let score = 0;
let gameOver = false;

// Simulate simple 3D: scale paddle/ball as they move "deeper"
function scaleByDepth(y) {
  // y: 0 (top, far) to canvas.height (bottom, near)
  const minScale = 0.6, maxScale = 1.2;
  return minScale + (maxScale - minScale) * (y / canvas.height);
}

// Draw paddle
function drawPaddle() {
  const scale = scaleByDepth(paddleY);
  ctx.save();
  ctx.translate(paddleX + paddleWidth/2, paddleY + paddleHeight/2);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#0ff";
  ctx.fillRect(-paddleWidth/2, -paddleHeight/2, paddleWidth, paddleHeight);
  ctx.restore();
}

// Draw ball
function drawBall() {
  const scale = scaleByDepth(ballY);
  ctx.save();
  ctx.translate(ballX, ballY);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.arc(0, 0, ballRadius, 0, Math.PI*2);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.closePath();
  ctx.restore();
}

// Draw score
function drawScore() {
  ctx.font = "20px Arial";
  ctx.fillStyle = "#fff";
  ctx.fillText("Score: " + score, 10, 30);
}

// Draw everything
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPaddle();
  drawBall();
  drawScore();
  if (gameOver) {
    ctx.font = "40px Arial";
    ctx.fillStyle = "#f00";
    ctx.fillText("Game Over!", canvas.width/2 - 120, canvas.height/2);
    ctx.font = "20px Arial";
    ctx.fillText("Refresh to restart", canvas.width/2 - 80, canvas.height/2 + 40);
  }
}

// Update game state
function update() {
  if (gameOver) return;
  // Move paddle
  if (rightPressed && paddleX < canvas.width - paddleWidth) paddleX += 8;
  if (leftPressed && paddleX > 0) paddleX -= 8;

  // Move ball
  ballX += ballDX;
  ballY += ballDY;

  // Wall collision
  if (ballX < ballRadius || ballX > canvas.width - ballRadius) ballDX *= -1;
  if (ballY < ballRadius) ballDY *= -1;

  // Paddle collision
  if (
    ballY + ballRadius > paddleY &&
    ballX > paddleX &&
    ballX < paddleX + paddleWidth
  ) {
    ballDY = -Math.abs(ballDY);
    score++;
    // Add some randomness for "3D" effect
    ballDX += (Math.random() - 0.5) * 2;
  }

  // Game over
  if (ballY > canvas.height - ballRadius) {
    gameOver = true;
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Controls
document.addEventListener("keydown", e => {
  if (e.key === "Right" || e.key === "ArrowRight") rightPressed = true;
  if (e.key === "Left" || e.key === "ArrowLeft") leftPressed = true;
});
document.addEventListener("keyup", e => {
  if (e.key === "Right" || e.key === "ArrowRight") rightPressed = false;
  if (e.key === "Left" || e.key === "ArrowLeft") leftPressed = false;
});

gameLoop();