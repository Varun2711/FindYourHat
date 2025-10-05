const prompt = require('prompt-sync')({sigint: true});
const Field = require('./field.js');
const Game = require('./game.js');

const field = new Field(0,0, 18, 19, 20, 20);
const game = new Game(field);

while (game.isPlaying()) {
    console.clear()
    game.displayGame()
    try {
        game.makeMove()
    } catch (err) {
        prompt(`${err}\nPress enter to continue...`);
    }
}

if (game.checkWin()) {
    console.log('You found the hat!');
} else {
    console.log('You fell into a hole :(');
}

                