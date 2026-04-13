class Tamagotchi {
    constructor() {
        this.hunger = 100;
        this.energy = 100;
        this.mood = 100;

        this.x = 100;
        this.targetX = null;
        this.speed = 2;

        this.isEating = false;

        this.init();
        this.startLoop();
    }

    init() {
        this.createPet();
        this.createFoodButton();
    }

    createPet() {
        this.pet = document.createElement("div");
        this.pet.className = "tamagotchi-pet";
        document.body.appendChild(this.pet);

        this.updatePosition();

        // Перетаскивание
        let isDragging = false;

        this.pet.addEventListener("mousedown", () => {
            isDragging = true;
        });

        document.addEventListener("mouseup", () => {
            isDragging = false;
        });

        document.addEventListener("mousemove", (e) => {
            if (isDragging) {
                this.x = e.clientX;
                this.updatePosition();
            }
        });
    }

    createFoodButton() {
        this.button = document.createElement("button");
        this.button.className = "tamagotchi-feed-btn";
        this.button.innerText = "🍖 Feed";

        this.button.onclick = () => {
            this.spawnFood();
        };

        document.body.appendChild(this.button);
    }

    spawnFood() {
        if (this.food) return;

        this.food = document.createElement("div");
        this.food.className = "tamagotchi-food";

        this.foodX = Math.random() * (window.innerWidth - 50);

        this.food.style.left = this.foodX + "px";

        document.body.appendChild(this.food);

        this.targetX = this.foodX;
        this.isEating = true;
    }

    updatePosition() {
        this.pet.style.left = this.x + "px";
    }

    move() {
        if (this.targetX !== null) {
            if (Math.abs(this.x - this.targetX) < 2) {
                this.targetX = null;

                if (this.isEating) {
                    this.eat();
                }
            }
            else {
                this.x += this.x < this.targetX ? this.speed : -this.speed;
            }
        }

        this.updatePosition();
    }

    eat() {
        if (!this.food) return;

        this.hunger = Math.min(100, this.hunger + 30);
        this.mood += 5;

        this.food.remove();
        this.food = null;
        this.isEating = false;
    }

    decay() {
        this.hunger -= 0.02;
        this.energy -= 0.01;
        this.mood -= 0.015;

        this.updateState();
    }

    updateState() {
        if (this.hunger < 30) {
            this.pet.classList.add("sad");
        }
        else {
            this.pet.classList.remove("sad");
        }
    }

    startLoop() {
        const loop = () => {
            this.move();
            this.decay();

            requestAnimationFrame(loop);
        };

        loop();
    }
}

// Автостарт
window.addEventListener("DOMContentLoaded", () => {
    new Tamagotchi();
});