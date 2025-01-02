const words = ["RIOPAN", "MAGALDRATO", "DIMETICONA", "ALIVIO", "ACIDEZ", "PROTECCION", "REFLUJO", "SINEFECTOS", "GASTRODUODENAL", "SABOR"];
const gridSize = 14;
let wordGrid;
let currentSelection = [];
let wordsFound = [];
const element = document.getElementById("miElement");
const btn3 = document.getElementById("btn3");
const congratulation = document.getElementById('congratulation');
const clickSound = document.getElementById('sound');
const sound_finish = document.getElementById('sound_congratulation');
const clickSound_word = document.getElementById('sound_able');
const card_start2 = document.getElementById('card_start2');

document.addEventListener('DOMContentLoaded', () => {
    startNewGame();
});

function startNewGame() {
    wordGrid = generateEmptyGrid(gridSize);
    currentSelection = [];
    wordsFound = [];
    placeWordsInGrid(words, wordGrid);
    renderGrid(wordGrid);
    renderWordsList(words);
}

function generateEmptyGrid(size) {
    return Array(size).fill(null).map(() => Array(size).fill('_'));
}

// Colocar palabras en la cuadrícula
function placeWordsInGrid(words, grid) {
    words.forEach(word => {
        let placed = false;
        while (!placed) {
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * gridSize);

            // Elegir aleatoriamente una dirección entre horizontal, vertical y diagonal
            const direction = Math.floor(Math.random() * 3);  // 0: horizontal, 1: vertical, 2: diagonal

            if (canPlaceWordAt(word, grid, row, col, direction)) {
                // Colocar la palabra dependiendo de la dirección
                if (direction === 0) { // Horizontal
                    for (let i = 0; i < word.length; i++) {
                        grid[row][col + i] = word[i];
                    }
                } else if (direction === 1) { // Vertical
                    for (let i = 0; i < word.length; i++) {
                        grid[row + i][col] = word[i];
                    }
                } else { // Diagonal
                    for (let i = 0; i < word.length; i++) {
                        grid[row + i][col + i] = word[i];
                    }
                }
                placed = true;
            }
        }
    });
}

// Verificar si se puede colocar una palabra en la cuadrícula
function canPlaceWordAt(word, grid, row, col, direction) {
    if (direction === 0) { // Horizontal
        if (col + word.length > gridSize) return false; // Verificar si cabe en la fila
        for (let i = 0; i < word.length; i++) {
            if (grid[row][col + i] !== '_') return false; // Verificar si hay conflicto con otras palabras
        }
    } else if (direction === 1) { // Vertical
        if (row + word.length > gridSize) return false; // Verificar si cabe en la columna
        for (let i = 0; i < word.length; i++) {
            if (grid[row + i][col] !== '_') return false; // Verificar si hay conflicto con otras palabras
        }
    } else { // Diagonal
        if (row + word.length > gridSize || col + word.length > gridSize) return false; // Verificar si cabe en la diagonal
        for (let i = 0; i < word.length; i++) {
            if (grid[row + i][col + i] !== '_') return false; // Verificar si hay conflicto con otras palabras
        }
    }
    return true;
}

// Renderizar la cuadrícula
function renderGrid(grid) {
    const container = document.getElementById('wordSearchContainer');
    container.innerHTML = '';
    grid.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
            const cellElement = document.createElement('div');
            cellElement.textContent = cell === '_' ? String.fromCharCode(65 + Math.floor(Math.random() * 26)) : cell;
            cellElement.dataset.index = rowIndex * gridSize + colIndex;
            cellElement.addEventListener('touchstart', (e) => startSelection(e, rowIndex, colIndex, cellElement));
            container.appendChild(cellElement);
        });
    });
}

// Renderizar la lista de palabras
function renderWordsList(words) {
    const wordsListContainer = document.getElementById('wordsList');
    wordsListContainer.innerHTML = '';
    words.forEach(word => {
        const wordElement = document.createElement('div');
        wordElement.textContent = word;
        wordElement.setAttribute('data-word', word);
        wordsListContainer.appendChild(wordElement);
    });
}

// Iniciar selección de celdas
function startSelection(event, rowIndex, colIndex, cellElement) {
    event.preventDefault();  // Evita el comportamiento predeterminado en dispositivos táctiles
    currentSelection = [];   // Reiniciar la selección actual
    cellElement.classList.add('selected');
    currentSelection.push(rowIndex * gridSize + colIndex);
    document.addEventListener('touchmove', moveSelection);
    document.addEventListener('touchend', endSelection);
}

// Mover la selección
function moveSelection(event) {
    const touch = event.touches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    if (element && element.dataset.index) {
        const rowIndex = Math.floor(element.dataset.index / gridSize);
        const colIndex = element.dataset.index % gridSize;

        if (!currentSelection.includes(rowIndex * gridSize + colIndex)) {
            element.classList.add('selected');
            currentSelection.push(rowIndex * gridSize + colIndex);
        }
    }
}

// Finalizar selección
function endSelection() {
    document.removeEventListener('touchmove', moveSelection);
    document.removeEventListener('touchend', endSelection);

    // Verificar si la selección forma una palabra
    const selectedWord = currentSelection.map(idx => {
        const row = Math.floor(idx / gridSize);
        const col = idx % gridSize;
        return wordGrid[row][col];
    }).join('');

        // Añadir la palabra encontrada a la lista de palabras encontradas
    if (words.includes(selectedWord) && !wordsFound.includes(selectedWord)) {
        wordsFound.push(selectedWord);
        // Marcar las celdas de la palabra encontrada
        currentSelection.forEach(idx => {
            const cellElement = document.querySelector(`[data-index="${idx}"]`);
            cellElement.classList.add('found'); // Marcar la celda como encontrada
            cellElement.classList.remove('selecte'); // Asegurarse de que no esté marcada como seleccionada
        });
        
        // Marcar la palabra como encontrada en la lista de palabras
        document.querySelector(`[data-word="${selectedWord}"]`).classList.add('found');
        clickSound_word.play();
        currentSelection = [];

        if (wordsFound.length === words.length) {
            setTimeout(() => {
                sound_finish.play();
                element.classList.remove("boton2");
                btn3.classList.remove("btn3");
                element.classList.add("boton");
                btn3.classList.add("boton3");
                card_start2.classList.remove("card_final");
                card_start2.classList.add("card_final1");
                congratulation.classList.add("congratulation2");      
                startNewGame();
            }, 1000);
        }
    } else {
        // Si la selección no es válida, desmarcar las celdas seleccionadas
        currentSelection.forEach(idx => {
            const cellElement = document.querySelector(`[data-index="${idx}"]`);
            if (!cellElement.classList.contains('found')) { // Solo desmarcar si no está marcada como encontrada
                cellElement.classList.remove('selected');
            }
        });
        currentSelection = [];
    }
}

element.addEventListener('click', function () {
    clickSound.play();
    clickSound.onended = function () {
        window.location.href = '../4/index.html';  // Aquí pon la URL a la que quieras redirigir
    };
});