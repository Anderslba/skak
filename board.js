const board = document.querySelector('.board');

for (let row = 8; row >= 1; row--) {
    for (let col = 1; col <= 8; col++) {
        let field = document.createElement('div');
        field.classList.add("field")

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

