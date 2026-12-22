const parts = document.getElementById("parts");
const board = document.getElementById("board");
const info = document.getElementById("info");
let selected = null;
let count = 0;

function selectPiece(event) {
    if (selected) {
        selected.classList.remove("selected");
    }
    selected = event.currentTarget;
    selected.classList.add("selected");
    info.textContent = "Выбери клетку справа";
}

function place(cell, i) {
    if (!selected) {
        return;
    }

    if (Number(selected.dataset.id) !== i) {
        info.textContent = "Попробуй другую клетку";
        return;
    }

    cell.appendChild(selected);
    selected.classList.remove("selected");
    selected.draggable = false;
    selected.onclick = null;
    selected.ondragstart = null;
    selected = null;
    count++;
    info.textContent = count + " из 54";
    if (count === 54) info.textContent = "Победа!";
}

for (let i = 0; i < 54; i++) {
    const piece = document.createElement("div");
    piece.className = "piece";
    piece.dataset.id = i;
    const x = (i % 9) * 50;
    const y = Math.floor(i / 9) * 50;
    piece.style.backgroundPosition = "-" + x + "px -" + y + "px";
    piece.draggable = true;
    piece.ondragstart = selectPiece;
    piece.onclick = selectPiece;
    const slot = document.createElement("div");
    slot.style.order = Math.floor(Math.random() * 10000);
    slot.appendChild(piece);
    parts.appendChild(slot);

    const cell = document.createElement("div");
    cell.className = "cell";
    cell.ondragover = function (event) {
        event.preventDefault();
    };
    cell.ondrop = cell.onclick = function () {
        place(cell, i);
    };
    board.appendChild(cell);

    if (i === 0 || i === 17 || i === 26 || i === 28 || i === 53) {
        selected = piece;
        place(cell, i);
    }
}   
