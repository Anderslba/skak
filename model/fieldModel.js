export class Field {
    #id;
    #piece;

    constructor(id) {
        this.#id = id;
    }

    getPiece() {
        return this.#piece;
    }

    setPiece(piece) {
        this.#piece = piece; 
    }

    getId() {
        return this.#id;
    }
}