const words = ["RIOPAN", "MAGALDRATO", "DIMETICONA", "ALIVIO", "ACIDEZ", "PROTECCION", "REFLUJO", "SINEFECTOS" , "GASTRODUODENAL" , "SABOR"]; 
const gridSize = 14; 
let wordGrid;
let currentSelection = []; 
let wordsFound = []; 
const element = document.getElementById("miElement");
const btn3 = document.getElementById("btn3");
const congratulation = document.getElementById('congratulation');
const clickSound = document.getElementById('sound');
const clickSound_word = document.getElementById('sound_able');
const card_start1 = document.getElementById('card_start1');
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

function placeWordsInGrid(words, grid) {
    words.forEach(word => {
        let placed = false;
        while (!placed) {
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * (gridSize - word.length));
            if (canPlaceWordAt(word, grid, row, col)) {
                for (let i = 0; i < word.length; i++) {
                    grid[row][col + i] = word[i];
                }
                placed = true;
            }
        }
    });
}

function canPlaceWordAt(word, grid, row, col) {
    for (let i = 0; i < word.length; i++) {
        if (grid[row][col + i] !== '_') return false;
    }
    return true;
}

function renderGrid(grid) {
    const container = document.getElementById('wordSearchContainer');
    container.innerHTML = '';
    grid.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
            const cellElement = document.createElement('div');
cellElement.textContent = cell === '_' ? String.fromCharCode(65 + Math.floor(Math.random() * 26)) : cell;
    cellElement.dataset.index = rowIndex * gridSize + colIndex;
            cellElement.addEventListener('click', () => selectCell(rowIndex, colIndex, cellElement));
            container.appendChild(cellElement);
        });
    });
}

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

function selectCell(rowIndex, colIndex, cellElement) {
    const index = rowIndex * gridSize + colIndex;
    if (currentSelection.includes(index)) return;
    cellElement.classList.add('selected');
    currentSelection.push(index);

    const selectedWord = currentSelection.map(idx => {
        const row = Math.floor(idx / gridSize);
        const col = idx % gridSize;
        return wordGrid[row][col];
    }).join('');

    if (words.includes(selectedWord) && !wordsFound.includes(selectedWord)) {
        wordsFound.push(selectedWord);
        //alert(`¡Has encontrado la palabra "${selectedWord}"!`);
        currentSelection.forEach(idx => {
            document.querySelector(`[data-index="${idx}"]`).classList.add('found');
        });
       clickSound_word.play();
        document.querySelector(`[data-word="${selectedWord}"]`).classList.add('found');
        currentSelection = [];

        if (wordsFound.length === words.length) {
            setTimeout(() => {
                //alert('¡Has ganado!');
                element.classList.remove("boton2");
                btn3.classList.remove("btn3");
                element.classList.add("boton");
                btn3.classList.add("boton3");
                card_start1.classList.remove("card_inicio");
                card_start1.classList.add("card_inicio1");
                card_start2.classList.remove("card_final");
                card_start2.classList.add("card_final1");
                congratulation.classList.add("congratulation2");
                startNewGame();
                
                
            }, 1000);
        }
    } else if (!words.some(word => word.startsWith(selectedWord))) {
        currentSelection.forEach(idx => {
            document.querySelector(`[data-index="${idx}"]`).classList.remove('selected');
        });
        currentSelection = [];
    }
}

element.addEventListener('click', function(){
    clickSound.play();

    clickSound.onended = function() {
        window.location.href = '../4/index.html';  // Aquí pon la URL a la que quieras redirigir
    };
});