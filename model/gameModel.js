import { Field } from "./fieldModel.js";

export class Game {
    #board;

    constructor() {
        
        this.#board = new Array(8);
        for (let i = 0; i < 8; i++) {
            this.#board[i] = new Array(8);
        }

        for (let row = 7; row >= 0; row--) {
            for (let col = 0; col < 8; col++) {
                let fieldId = String.fromCharCode(col + 97) + (row + 1);
                let field = new Field(fieldId);
                this.#board[row][col] = field;
            }
        }

        for (let col = 0; col < 8; col++) {
            this.#board[6][col].setPiece()
        }
    }

    print() {
        for (let row = 7; row >= 0; row--) {
            let rowStr = "";
            for (let col = 0; col < 8; col++) {
                rowStr += this.#board[row][col].getId() + " "
            }
            console.log(rowStr);
        }
    }


}