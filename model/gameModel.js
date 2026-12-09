import { Field } from "./fieldModel.js";

export function Game() {
    const newGame = {};

    let board = [];
    for (let i = 0; i < 8; i++) {
        board[i] = [];
    }

    for (let row = 7; row >= 0; row--) {
        for (let col = 0; col < 8; col++) {
            let fieldId = String.fromCharCode(col + 97) + (row + 1);
            let field = new Field(fieldId);
            board[row][col] = field;
        }
    }

    for (let col = 0; col < 8; col++) {
        board[6][col].setPiece();
    };

    newGame.board = board;
    newGame.print = function () {
        board.forEach((row) => {
            let rowStr = "";
            row.forEach((field) => {
                rowStr += field.getId()+ " ";
            })
            console.log(rowStr);
        })
    }
    Object.setPrototypeOf(newGame, Game.prototype);

    return newGame;
}