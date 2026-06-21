const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
let speed;
let game;
let gameStarted = false;
let score = 0;
let snake = [
    { x: 200, y: 200 }
];
let food = generateFood();
let touchStartX = 0;
let touchStartY = 0;
let highScore = localStorage.getItem("highScore") || 0;
document.getElementById("highScore").textContent = highScore;

let direction = "RIGHT";
let bonusFood = null;
function drawFood() {

    ctx.fillStyle = "red";

    ctx.beginPath();

    ctx.arc(
        food.x + box/2,
        food.y + box/2,
        box/2,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.fillStyle = "green";

    ctx.fillRect(
        food.x + 8,
        food.y - 2,
        4,
        8
    );
}
function generateBonusFood() {
    bonusFood = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };
}

function drawBonusFood() {
    if (bonusFood) {
        ctx.fillStyle = "gold";
        ctx.beginPath();
        ctx.arc(
            bonusFood.x + box / 2,
            bonusFood.y + box / 2,
            box / 2,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
}
function drawSnake() {

    snake.forEach((part, index) => {

        ctx.fillStyle = index === 0 ? "#00ff00" : "#00aa00";

        ctx.beginPath();
        ctx.roundRect(part.x, part.y, box, box, 5);
        ctx.fill();

        if (index === 0) {

         ctx.fillStyle = "white";

ctx.beginPath();
ctx.arc(part.x + 6, part.y + 7, 2, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(part.x + 14, part.y + 7, 2, 0, Math.PI * 2);
ctx.fill();

ctx.fillStyle = "black";

ctx.beginPath();
ctx.arc(part.x + 6, part.y + 7, 1, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(part.x + 14, part.y + 7, 1, 0, Math.PI * 2);
ctx.fill();
        }
    });
}

function generateFood() {

    let newFood;

    do {
        newFood = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };
    } while (
        snake.some(segment =>
            segment.x === newFood.x &&
            segment.y === newFood.y
        )
    );

    return newFood;
}
function updateHighScore() {
    if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
        document.getElementById("highScore").textContent = highScore;
    }
}

function moveSnake() {

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "RIGHT") headX += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;

    let newHead = {
        x: headX,
        y: headY
    };

    // Bonus food collision
    if (
        bonusFood &&
        headX === bonusFood.x &&
        headY === bonusFood.y
    ) {

        score += 5;

        document.getElementById("score").textContent = score;

        updateHighScore();

        bonusFood = null;

        // Snake grows when bonus food is eaten
        snake.unshift(newHead);

        return;
    }

    // Normal food collision
    if (headX === food.x && headY === food.y) {

        score++;

        document.getElementById("score").textContent = score;

        updateHighScore();

        updateSpeed();

        // Generate bonus food every 10 points
        if (score > 0 && score % 10 === 0 && !bonusFood) {
            generateBonusFood();
        }

        food = generateFood();

    } else {

        snake.pop();
    }

    snake.unshift(newHead);
}

function gameLoop() {
    console.log("gameLoop running");
    

    moveSnake();

    let head = snake[0];

    // Wall collision
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= canvas.width ||
        head.y >= canvas.height
    ) {
    clearInterval(game);

document.getElementById("finalScore").textContent = score;

document.getElementById("gameOverScreen").style.display = "block";
document.getElementById("playAgainBtn").addEventListener("click", () => {
    location.reload();
});

return;
    }

    // Self collision
    if (collision(head, snake)) {
        clearInterval(game);
setTimeout(() => {
    alert("Game Over! Score: " + score);
    location.reload();
}, 100);
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawFood();
    drawSnake();
    drawBonusFood();
}
function collision(head, snake) {
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}



document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    }

    if (event.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    }

    if (event.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    }

    if (event.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }

});

canvas.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

canvas.addEventListener("touchend", (e) => {

    let touchEndX = e.changedTouches[0].clientX;
    let touchEndY = e.changedTouches[0].clientY;

    let dx = touchEndX - touchStartX;
    let dy = touchEndY - touchStartY;

    if (Math.abs(dx) > Math.abs(dy)) {

        if (dx > 0 && direction !== "LEFT") {
            direction = "RIGHT";
        } else if (dx < 0 && direction !== "RIGHT") {
            direction = "LEFT";
        }

    } else {

        if (dy > 0 && direction !== "UP") {
            direction = "DOWN";
        } else if (dy < 0 && direction !== "DOWN") {
            direction = "UP";
        }

    }
});


document.getElementById("startBtn").addEventListener("click", () => {

    console.log("1");

    if (gameStarted) return;

    gameStarted = true;

    console.log("2");

    document.getElementById("menu").style.display = "none";

    console.log("3");

    canvas.style.display = "block";

    console.log("4");

    document.getElementById("restartBtn").style.display = "inline-block";

    console.log("5");

    speed = parseInt(
        document.getElementById("difficulty").value
    );

    console.log("6");

    game = setInterval(gameLoop, speed);

    console.log("7");
});
document.getElementById("restartBtn").addEventListener("click", () => {
    location.reload();
});
function updateSpeed() {

    if (score > 0 && score % 5 === 0) {

        clearInterval(game);

        speed = Math.max(50, speed - 10);

        game = setInterval(gameLoop, speed);
    }
}