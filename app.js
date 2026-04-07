const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const poop = {
    x: canvas.width / 2,
    y: canvas.height - 50,
    size: 40,
    speed: 5,
    color: '#6F4E37' // Poop brown color
};

let rightPressed = false;
let leftPressed = false;

document.addEventListener('keydown', keyDownHandler, false);
document.addEventListener('keyup', keyUpHandler, false);

function keyDownHandler(event) {
    if (event.key === 'Right' || event.key === 'ArrowRight') {
        rightPressed = true;
    } else if (event.key === 'Left' || event.key === 'ArrowLeft') {
        leftPressed = true;
    }
}

function keyUpHandler(event) {
    if (event.key === 'Right' || event.key === 'ArrowRight') {
        rightPressed = false;
    } else if (event.key === 'Left' || event.key === 'ArrowLeft') {
        leftPressed = false;
    }
}

function drawPoop() {
    ctx.beginPath();
    // Basic poop shape (you can make this more complex)
    ctx.arc(poop.x, poop.y, poop.size / 2, 0, Math.PI * 2);
    ctx.fillStyle = poop.color;
    ctx.fill();
    ctx.closePath();

    // Add some "texture" or detail
    ctx.beginPath();
    ctx.arc(poop.x - poop.size / 4, poop.y - poop.size / 4, poop.size / 4, 0, Math.PI * 2);
    ctx.fillStyle = '#5A3B2A';
    ctx.fill();
    ctx.closePath();

    ctx.beginPath();
    ctx.arc(poop.x + poop.size / 4, poop.y - poop.size / 8, poop.size / 5, 0, Math.PI * 2);
    ctx.fillStyle = '#5A3B2A';
    ctx.fill();
    ctx.closePath();
}

function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas

    drawPoop();

    if (rightPressed && poop.x < canvas.width - poop.size / 2) {
        poop.x += poop.speed;
    } else if (leftPressed && poop.x > poop.size / 2) {
        poop.x -= poop.speed;
    }

    requestAnimationFrame(update);
}

update();