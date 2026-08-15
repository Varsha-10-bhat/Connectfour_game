const rows = 6;
const cols = 7;
let board = Array.from({ length: rows }, () => Array(cols).fill(null));
let currentPlayer = 'red';
let gameActive = true;

const boardElement = document.getElementById('board');
const playerElement = document.getElementById('player');
const messageElement = document.getElementById('message');
const restartButton = document.getElementById('restartBtn');

function createBoard() {
    boardElement.innerHTML = '';
    boardElement.style.gridTemplateColumns = `repeat(${cols}, 70px)`;

    for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = row;
            cell.dataset.col = col;
            boardElement.appendChild(cell);
        }
    }
}

function renderBoard() {
    const cells = boardElement.querySelectorAll('.cell');
    cells.forEach((cell) => {
        const row = Number(cell.dataset.row);
        const col = Number(cell.dataset.col);
        const value = board[row][col];

        cell.className = 'cell';
        if (value) {
            cell.classList.add(value);
        }
    });
}

function getPlayerName(player) {
    return player === 'red' ? 'Red' : 'Yellow';
}

function getNextRow(col) {
    for (let row = rows - 1; row >= 0; row -= 1) {
        if (!board[row][col]) {
            return row;
        }
    }
    return -1;
}

function checkWin(row, col) {
    const player = board[row][col];
    const directions = [
        [1, 0],
        [0, 1],
        [1, 1],
        [1, -1]
    ];

    return directions.some(([deltaRow, deltaCol]) => {
        let count = 1;

        for (let step = 1; step < 4; step += 1) {
            const nextRow = row + deltaRow * step;
            const nextCol = col + deltaCol * step;
            if (nextRow < 0 || nextRow >= rows || nextCol < 0 || nextCol >= cols) {
                break;
            }
            if (board[nextRow][nextCol] !== player) {
                break;
            }
            count += 1;
        }

        for (let step = 1; step < 4; step += 1) {
            const nextRow = row - deltaRow * step;
            const nextCol = col - deltaCol * step;
            if (nextRow < 0 || nextRow >= rows || nextCol < 0 || nextCol >= cols) {
                break;
            }
            if (board[nextRow][nextCol] !== player) {
                break;
            }
            count += 1;
        }

        return count >= 4;
    });
}

function isBoardFull() {
    return board.every((row) => row.every((cell) => cell));
}

function updateStatus(message, playerName) {
    messageElement.textContent = message;
    playerElement.textContent = playerName ? `Current Player: ${playerName}` : 'Current Player: Red';
}

function dropDisc(column) {
    if (!gameActive) {
        return;
    }

    const row = getNextRow(column);
    if (row === -1) {
        messageElement.textContent = 'That column is full. Try another one.';
        return;
    }

    board[row][column] = currentPlayer;
    renderBoard();

    if (checkWin(row, column)) {
        gameActive = false;
        updateStatus(`${getPlayerName(currentPlayer)} wins!`, '');
        return;
    }

    if (isBoardFull()) {
        gameActive = false;
        updateStatus('It\'s a draw!', '');
        return;
    }

    currentPlayer = currentPlayer === 'red' ? 'yellow' : 'red';
    updateStatus(`${getPlayerName(currentPlayer)}'s turn`, getPlayerName(currentPlayer));
}

function resetGame() {
    board = Array.from({ length: rows }, () => Array(cols).fill(null));
    currentPlayer = 'red';
    gameActive = true;
    renderBoard();
    updateStatus("Red's turn", 'Red');
}

boardElement.addEventListener('click', (event) => {
    const cell = event.target.closest('.cell');
    if (!cell) {
        return;
    }
    const column = Number(cell.dataset.col);
    dropDisc(column);
});

restartButton.addEventListener('click', resetGame);

createBoard();
renderBoard();
updateStatus("Red's turn", 'Red');