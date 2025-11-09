import { PipeObstacle } from "./pipeObstacle.js"; 
import { Bird } from "./bird.js";

let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d");

let bird = new Bird(canvas, pencil);
let testPipe = new PipeObstacle(canvas, pencil);

let score = 0;
let gameInterval;
let scoreInterval;
let isGameOver = false;

//  MAIN GAME LOOP
function gameLoop() {
    pencil.clearRect(0, 0, canvas.width, canvas.height);

    testPipe.move();
    testPipe.draw();

    bird.gravity();
    bird.draw();

    // Die if bird hits top or bottom of screen
    if (bird.y <= 0 || bird.y + bird.height >= canvas.height) {
    gameOver();
    }


    if (bird.isHitByPipe(testPipe)) {
        gameOver();
    }
}

//  SCORE LOOP
function raiseScore() {
    score++;
    document.getElementById("scoreDisplay").innerHTML = "SCORE: " + score;
}

//  GAME OVER FUNCTION
function gameOver() {
    if (isGameOver) return; // prevent repeat calls
    isGameOver = true;

    console.log("you're dead, comrade!");

    clearInterval(gameInterval);
    clearInterval(scoreInterval);

    pencil.fillStyle = "red";
    pencil.font = "30px Arial";
    pencil.fillText("GAME OVER", 90, 200);
    pencil.fillText("Click or Press Key to Restart", 30, 240);
}

// RESTART FUNCTION
function restartGame() {
    if (!isGameOver) return; // only restart if dead

    // Reset objects & score
    bird = new Bird(canvas, pencil);
    testPipe = new PipeObstacle(canvas, pencil);
    score = 0;
    document.getElementById("scoreDisplay").innerHTML = "SCORE: 0";
    isGameOver = false;

    // Restart loops
    gameInterval = setInterval(gameLoop, 50);
    scoreInterval = setInterval(raiseScore, 1000);
}

// START THE GAME
gameInterval = setInterval(gameLoop, 50);
scoreInterval = setInterval(raiseScore, 1000);

// CONTROLS
function detectClick() {
    if (isGameOver) restartGame();
    else bird.flap();
}

function detectKey() {
    if (isGameOver) restartGame();
    else bird.flap();
}

canvas.addEventListener("click", detectClick);
document.addEventListener("keypress", detectKey);
