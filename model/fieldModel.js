export function Field(id) {
    let newField = {};

    newField.id = id;

    newField.getId = function() {
        return id;
    }

    newField.setPiece = function (piece) {
        newField.piece = piece;
    }

    newField.getPiece = function() {
        return newField.piece;
    }

    Object.setPrototypeOf(newField, Field.prototype)

    return newField;
}