import { Game } from "./model/gameModel.js"

const board = document.querySelector('.board');

function initializeBoard() {
    for (let row = 8; row >= 1; row--) {
        for (let col = 1; col <= 8; col++) {
            let field = document.createElement('div');
            field.classList.add("field")
            let fieldId = String.fromCharCode(col + 96) + row;
            field.setAttribute("id", fieldId)

            const backgroundColor = (row + col) % 2 == 1 ? '#DDC5A3' : '#9F7D3E'
            field.style.backgroundColor = backgroundColor;
            
            if (col == 1) {
                let rowNum = document.createElement('span');
                rowNum.innerHTML = row;
                rowNum.classList.add("rowNum")
                field.appendChild(rowNum);
            }

            if (row == 1) {
                let colChar = document.createElement('span');
                colChar.innerHTML = String.fromCharCode(col + 96);
                colChar.classList.add("colChar")
                field.appendChild(colChar);
            }

            board.appendChild(field)
        }
    }
}

function initializePieces() {
    let whitePawnFields = document.querySelectorAll('.field[id$="2"]');
    let whiteRookFields = document.querySelectorAll('.field#a1, .field#h1');
    let whiteKnightFields = document.querySelectorAll('.field#b1, .field#g1');
    let whiteBishopFields = document.querySelectorAll('.field#c1, .field#f1');
    let whiteQueenField = document.querySelector('.field#d1')
    let whiteKingField = document.querySelector('.field#e1')

    
    whitePawnFields.forEach((field) => {
        const pawn = createPiece('wp.svg')
        field.appendChild(pawn)
    })

    whiteRookFields.forEach((field) => {
        const rook = createPiece('wr.svg')
        field.appendChild(rook)
    })

    whiteKnightFields.forEach((field) => {
        const knight = createPiece('wn.svg')
        field.appendChild(knight)
    })

    whiteBishopFields.forEach((field) => {
        const bishop = createPiece('wb.svg');
        field.appendChild(bishop)
    })

    whiteQueenField.appendChild(createPiece('wq.svg'))
    whiteKingField.appendChild(createPiece('wk.svg'))

    let blackPawnFields = document.querySelectorAll('.field[id$="7"]');
    let blackRookFields = document.querySelectorAll('.field#a8, .field#h8');
    let blackKnightFields = document.querySelectorAll('.field#b8, .field#g8');
    let blackBishopFields = document.querySelectorAll('.field#c8, .field#f8');
    let blackQueenField = document.querySelector('.field#d8')
    let blackKingField = document.querySelector('.field#e8')

    
    blackPawnFields.forEach((field) => {
        const pawn = createPiece('bp.svg')
        field.appendChild(pawn)
    })

    blackRookFields.forEach((field) => {
        const rook = createPiece('br.svg')
        field.appendChild(rook)
    })

    blackKnightFields.forEach((field) => {
        const knight = createPiece('bn.svg')
        field.appendChild(knight)
    })

    blackBishopFields.forEach((field) => {
        const bishop = createPiece('bb.svg');
        field.appendChild(bishop)
    })

    blackQueenField.appendChild(createPiece('bq.svg'))
    blackKingField.appendChild(createPiece('bk.svg'))
}

function createPiece(svgName) {
    const piece = document.createElement('img')
    piece.classList.add('piece');
    piece.src = 'C:/Users/ander/Desktop/skak/pieces/' + svgName;
    return piece;
}

function main() {
    
    const game = Game();
    game.print()

    console.log(game.__proto__)
}

main();
