const size = 12;
const mines = 20;
const board = document.querySelector('#board');
const message = document.querySelector('#status');
const flagCount = document.querySelector('#flag-count');
const field = []; // field[row][col] — клетка в указанной строке и столбце
let opened = 0;
let flags = 0;
let finished = false;

function markCell(cell) {
  if (finished || cell.open) return;
  if (cell.flag) {
    cell.flag = false;
    cell.button.textContent = '';
    flags--;
  } else {
    cell.flag = true;
    cell.button.textContent = '⚑';
    flags++;
  }
  flagCount.textContent = flags;
}

function placeMines(firstCell) {
  let placed = 0;
  while (placed < mines) {
    const row = Math.floor(Math.random() * size);
    const col = Math.floor(Math.random() * size);
    const cell = field[row][col];
    if (cell !== firstCell && !cell.mine) {
      cell.mine = true;
      placed++;
    }
  }
}

function neighbors(cell) {
  const list = [];
  for (let row = cell.row - 1; row <= cell.row + 1; row++) {
    for (let col = cell.col - 1; col <= cell.col + 1; col++) {
      if (row < 0 || col < 0 || row >= size || col >= size) continue;
      if (field[row][col] !== cell) list.push(field[row][col]);
    }
  }
  return list;
}

function openCell(cell) {
  if (finished || cell.open || cell.flag) return;
  if (opened === 0) {
    placeMines(cell);
    message.textContent = 'Игра идёт';
  }
  if (cell.mine) {
    finished = true;
    message.textContent = 'Поражение. Ты открыл мину.';
    for (const row of field) {
      for (const other of row) {
        if (other.mine) {
          other.button.textContent = '✹';
          other.button.classList.add('mine');
        }
      }
    }
    cell.button.classList.add('hit');
    return;
  }

  cell.open = true;
  opened++;
  cell.button.classList.add('open');
  const nearby = neighbors(cell);
  let count = 0;
  for (const other of nearby) {
    if (other.mine) count++;
  }
  if (count > 0) {
    cell.button.textContent = count;
  } else {
    // Здесь рядом нет мин. Уже открытые клетки пропускаются в начале функции.
    for (const other of nearby) openCell(other);
  }
  if (opened === size * size - mines) {
    finished = true;
    message.textContent = 'Победа! Все безопасные клетки открыты.';
  }
}

function pressKey(event, cell) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    if (event.repeat) return;
    if (event.ctrlKey) markCell(cell);
    else openCell(cell);
    return;
  }
  let row = cell.row;
  let col = cell.col;
  if (event.key === 'ArrowUp') row--;
  else if (event.key === 'ArrowDown') row++;
  else if (event.key === 'ArrowLeft') col--;
  else if (event.key === 'ArrowRight') col++;
  else return;
  event.preventDefault();
  if (row >= 0 && row < size && col >= 0 && col < size) {
    field[row][col].button.focus();
  }
}

// Создаём поле по строкам. Для каждой клетки создаём одну кнопку.
document.querySelector('#mine-count').textContent = mines;
flagCount.textContent = flags;
message.textContent = 'Открой первую клетку';
for (let row = 0; row < size; row++) {
  field[row] = [];
  for (let col = 0; col < size; col++) {
    const button = document.createElement('button');
    const cell = { row, col, button, mine: false, flag: false, open: false };
    field[row][col] = cell;
    button.className = 'cell';
    button.setAttribute('aria-label', 'Клетка ' + (row + 1) + ', ' + (col + 1));
    button.onclick = function () { openCell(cell); };
    button.oncontextmenu = function (event) {
      event.preventDefault();
      markCell(cell);
    };
    button.onkeydown = function (event) { pressKey(event, cell); };
    board.appendChild(button);
  }
}
document.querySelector('#reset').onclick = function () {
  location.reload();
};
