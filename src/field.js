const {hat, hole, fieldCharacter, pathCharacter} = require('./characters');

class Field {
    #startX;
    #startY;
    #hatX;
    #hatY;
    #height;
    #width;
    #holeThreshold = Math.random() * (0.30 - 0.25) + 0.25; // between 25 and 35%
    #field;

    constructor(startX, startY, hatX, hatY, height, width) {
        this.#startX = startX;
        this.#startY = startY;
        this.#hatX = hatX !== startX ? hatX : width-1;
        this.#hatY = hatY !== startY ? hatY : height-1;
        this.#height = height > 0? height : 10;
        this.#width = width > 0? width : 10;

        this.#field = Field.#generateField(this);
    }

    getStart() {
        return {x: this.#startX, y: this.#startY}
    }

    getHat() {
        return {x: this.#hatX, y: this.#hatY}
    }

    getDim() {
        return {height: this.#height, width: this.#width}
    }

    getHoleTreshold() {
        return this.#holeThreshold;
    }

    toString() {
        let res = '';
        this.#field.forEach(row => res = res + row.join("") + '\n');
        return res;
    }

    updatePath(x, y) {
        this.#field[y][x] = pathCharacter;
    }

    isHole(x, y) {
        return this.#field.at(y).at(x) === hole;
    }

    static #generateField(field) {
        // get field properties
        let dim = field.getDim();
        let startCoords = field.getStart();
        let hatCoords = field.getHat();
        
        // initialize an empty array to store the matrix
        let res = [];

        // generate the field
        for (let i = 0; i < dim.height; i++) {
            // create a row
            res.push([])
            for(let j = 0; j < dim.width; j++) {
                
                // starting point
                if (i === startCoords.y && j === startCoords.x) {
                    res.at(-1).push(pathCharacter);
                    continue;
                } 
                
                // hat coordinates
                if (i === hatCoords.y && j === hatCoords.x) {
                    res.at(-1).push(hat);
                    continue;
                }

                res.at(-1).push(Math.random() > (1 - field.getHoleTreshold()) ? hole : fieldCharacter)
            }
        }

        return res;
    }
}

module.exports = Field;