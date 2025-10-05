const prompt = require('prompt-sync')({sigint: true});
const characters = require('./characters.js');

class Game {
    #field;
    #currX;
    #currY;

    constructor(field) {
        this.#field = field;
        const {x, y} = field.getStart();
        this.#currX = x;
        this.#currY = y;
    } 

    checkWin() {
        let {x, y} = this.#field.getHat();
        return (this.#currX == x && this.#currY == y);
    }

    checkLose() {
        return this.#field.isHole(this.#currX, this.#currY);
    }

    displayGame() {
        const {x, y} = this.#field.getHat();
        console.log(`You: (${this.#currX}, ${this.#currY})\nHat: (${x}, ${y})`);
        console.log(this.#field.toString());
    }

    isPlaying() {
        return !(this.checkWin() || this.checkLose());
    }

    makeMove() {
        let {height, width} = this.#field.getDim();
        let direction = prompt('Which way? ');

        switch (direction) {
            case 'l':
                if (this.#currX > 0) {
                    this.#currX--;
                } else {
                    throw new Error('Out of bounds... can\'t go left anymore');
                }
                break;

            case 'r':
                if (this.#currX < width-1) {
                    this.#currX++;
                } else {
                    throw new Error('Out of bounds... can\'t go right anymore');
                }
                break;

            case 'u':
                if (this.#currY > 0) {
                    this.#currY--;
                } else {
                    throw new Error('Out of bounds... can\'t go up anymore');
                }
                break;

            case 'd':
                if (this.#currY < height-1) {
                    this.#currY++;
                } else {
                    throw new Error('Out of bounds... can\'t go down anymore');
                }
                break;

            default:
                throw new Error('Please enter a valid option: l,r,u,d');
                break;
        }

        if (this.isPlaying()) {

            this.#field.updatePath(this.#currX, this.#currY);
        }

    }
}

module.exports = Game;