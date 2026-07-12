/*=====================================================
  BACKGROUND.JS
  Premium Animated Background
=====================================================*/

const canvas = document.createElement("canvas");
canvas.id = "backgroundCanvas";

document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

/*=====================================================
  STARFIELD
=====================================================*/

const STAR_COUNT = 500;

const stars = [];

class Star {

    constructor() {

        this.reset();

    }

    reset() {

        this.x = Math.random() * canvas.width;

        this.y = Math.random() * canvas.height;

        this.radius = Math.random() * 2 + 0.2;

        this.alpha = Math.random();

        this.speed = Math.random() * 0.02 + 0.003;

        this.direction = Math.random() > .5 ? 1 : -1;

    }

    update() {

        this.alpha += this.speed * this.direction;

        if (this.alpha >= 1) {

            this.direction = -1;

        }

        if (this.alpha <= .15) {

            this.direction = 1;

        }

    }

    draw() {

        ctx.beginPath();

        ctx.fillStyle = `rgba(255,255,255,${this.alpha})`;

        ctx.arc(

            this.x,

            this.y,

            this.radius,

            0,

            Math.PI * 2

        );

        ctx.fill();

    }

}

for (let i = 0; i < STAR_COUNT; i++) {

    stars.push(new Star());

}

/*=====================================================
  FLOATING HEARTS
=====================================================*/

const hearts = [];

class Heart {

    constructor() {

        this.reset();

    }

    reset() {

        this.x = Math.random() * canvas.width;

        this.y = canvas.height + Math.random() * 300;

        this.size = Math.random() * 18 + 10;

        this.speed = Math.random() * .8 + .4;

        this.opacity = Math.random() * .5 + .3;

        this.swing = Math.random() * 2;

        this.offset = Math.random() * 1000;

    }

    update() {

        this.y -= this.speed;

        this.x += Math.sin(

            (Date.now() * .001) + this.offset

        ) * .4;

        if (this.y < -50) {

            this.reset();

        }

    }

    draw() {

        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.scale(this.size / 20, this.size / 20);

        ctx.fillStyle = `rgba(255,70,170,${this.opacity})`;

        ctx.beginPath();

        ctx.moveTo(0,5);

        ctx.bezierCurveTo(

            15,-15,

            35,5,

            0,35

        );

        ctx.bezierCurveTo(

            -35,5,

            -15,-15,

            0,5

        );

        ctx.fill();

        ctx.restore();

    }

}

for (let i = 0; i < 35; i++) {

    hearts.push(new Heart());

}