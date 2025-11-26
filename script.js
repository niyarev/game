Telegram.WebApp.ready();

const puzzle = document.getElementById("puzzle");
const restartBtn = document.getElementById("restart");

const IMAGE = "https://i.imgur.com/8eKD15l.jpeg"; // можешь заменить картинку

let pieces = [];
let firstPick = null;

function createPuzzle() {
    puzzle.innerHTML = "";
    pieces = [];

    // 9 частей: 3x3
    for (let i = 0; i < 9; i++) {
        const piece = document.createElement("div");
        piece.classList.add("piece");
        
        const x = (i % 3) * 100;
        const y = Math.floor(i / 3) * 100;

        piece.style.backgroundImage = `url(${IMAGE})`;
        piece.style.backgroundPosition = `-${x}px -${y}px`;

        piece.dataset.correct = i;
        pieces.push(piece);
    }

    shuffle(pieces);

    pieces.forEach(p => {
        puzzle.appendChild(p);
        p.addEventListener("click", () => clickPiece(p));
    });
}

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function clickPiece(piece) {
    if (!firstPick) {
        firstPick = piece;
        piece.style.outline = "2px solid yellow";
        return;
    }

    // смена местами
    const a = firstPick;
    const b = piece;

    const parent = a.parentNode;
    const aNext = a.nextSibling;

    parent.insertBefore(a, b);
    parent.insertBefore(b, aNext);

    a.style.outline = "";
    firstPick = null;

    checkWin();
}

function checkWin() {
    const items = [...document.querySelectorAll(".piece")];
    const correct = items.every((p, idx) => Number(p.dataset.correct) === idx);

    if (correct) {
        alert("Готово!");
        
        // отправляем результат боту
        Telegram.WebApp.sendData(
            JSON.stringify({ status: "win", time: Date.now() })
        );

        Telegram.WebApp.close();
    }
}

restartBtn.onclick = createPuzzle;

createPuzzle();
