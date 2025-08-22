const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [{ x: 10, y: 10 }];
let food = {};
let score = 0;
let dx = 0;
let dy = 0;
let changingDirection = false;
let gameLoop;
let isGameOver = false;

function generateFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
}

function draw() {
    // Clear canvas
    ctx.fillStyle = '#eee';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    // Draw snake
    ctx.fillStyle = 'green';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

function update() {
    if (isGameOver) {
        return;
    }

    changingDirection = false;
    
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);

    // Check for collisions
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount || checkCollision()) {
        gameOver();
        return;
    }

    // Check if snake eats food
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = `Skor: ${score}`;
        generateFood();
    } else {
        snake.pop();
    }

    draw();
}

function checkCollision() {
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            return true;
        }
    }
    return false;
}

function gameOver() {
    isGameOver = true;
    clearInterval(gameLoop);
    alert(`Game Over! Skor Anda: ${score}`);
}

function restartGame() {
    clearInterval(gameLoop);
    snake = [{ x: 10, y: 10 }];
    score = 0;
    dx = 0;
    dy = 0;
    isGameOver = false;
    scoreElement.textContent = `Skor: 0`;
    generateFood();
    gameLoop = setInterval(update, 100);
}

document.addEventListener('keydown', (e) => {
    if (changingDirection) return;
    changingDirection = true;

    const key = e.key;

    if (key === 'ArrowLeft' && dx === 0) {
        dx = -1;
        dy = 0;
    } else if (key === 'ArrowUp' && dy === 0) {
        dx = 0;
        dy = -1;
    } else if (key === 'ArrowRight' && dx === 0) {
        dx = 1;
        dy = 0;
    } else if (key === 'ArrowDown' && dy === 0) {
        dx = 0;
        dy = 1;
    }
});

restartButton.addEventListener('click', restartGame);

// Initial setup
generateFood();
gameLoop = setInterval(update, 100);