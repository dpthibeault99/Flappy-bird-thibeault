export class PipeObstacle {

    canvas;
    pencil;

    constructor(canvas, pencil) {
        this.canvas = canvas;
        this.pencil = pencil;

        // Pipe movement speed
        this.speed = 5;

        // Pipe gap size
        this.gap = 150;

        // Randomize top pipe height
        this.topHeight = Math.floor(Math.random() * 200) + 50;

        // Define pipe collision corners (for your existing collision system)
        this.topPipeTopLeft = { x: canvas.width, y: 0 };
        this.topPipeBottomRight = { x: canvas.width + 80, y: this.topHeight };

        this.bottomPipeTopLeft = { x: canvas.width, y: this.topHeight + this.gap };
        this.bottomPipeBottomRight = { x: canvas.width + 80, y: canvas.height };

        //  Load pipe images
        this.topPipeImage = new Image();
        this.topPipeImage.src = "topPipe.png";

        this.bottomPipeImage = new Image();
        this.bottomPipeImage.src = "bottomPipe.png";
    }

    move() {
        this.topPipeTopLeft.x -= this.speed;
        this.topPipeBottomRight.x -= this.speed;
        this.bottomPipeTopLeft.x -= this.speed;
        this.bottomPipeBottomRight.x -= this.speed;

        // If pipe moves off screen, reset to right with new gap
        if (this.topPipeBottomRight.x < 0) {
            this.reset();
        }
    }

    reset() {
        this.topHeight = Math.floor(Math.random() * 200) + 50;

        this.topPipeTopLeft = { x: this.canvas.width, y: 0 };
        this.topPipeBottomRight = { x: this.canvas.width + 80, y: this.topHeight };

        this.bottomPipeTopLeft = { x: this.canvas.width, y: this.topHeight + this.gap };
        this.bottomPipeBottomRight = { x: this.canvas.width + 80, y: this.canvas.height };
    }

    draw() {
        // Calculate dimensions from collision points
        let topWidth = this.topPipeBottomRight.x - this.topPipeTopLeft.x;
        let topHeight = this.topPipeBottomRight.y - this.topPipeTopLeft.y;

        let bottomWidth = this.bottomPipeBottomRight.x - this.bottomPipeTopLeft.x;
        let bottomHeight = this.bottomPipeBottomRight.y - this.bottomPipeTopLeft.y;

        //  Draw pipe images
        this.pencil.drawImage(
            this.topPipeImage,
            this.topPipeTopLeft.x,
            this.topPipeTopLeft.y,
            topWidth,
            topHeight
        );

        this.pencil.drawImage(
            this.bottomPipeImage,
            this.bottomPipeTopLeft.x,
            this.bottomPipeTopLeft.y,
            bottomWidth,
            bottomHeight
        );
    }
}
