const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const resultText = document.getElementById("result");

const restartButton = document.getElementById("restart");

const playerModeButton = document.getElementById("playerMode");

const aiModeButton = document.getElementById("aiMode");

const scoreXElement = document.getElementById("scoreX");

const scoreOElement = document.getElementById("scoreO");

const scoreDrawElement = document.getElementById("scoreDraw");


let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";

let gameOver = false;

let aiMode = false;

let scoreX = 0;

let scoreO = 0;

let scoreDraw = 0;


/* Winning combinations */

const winningPatterns = [

    [0, 1, 2],

    [3, 4, 5],

    [6, 7, 8],

    [0, 3, 6],

    [1, 4, 7],

    [2, 5, 8],

    [0, 4, 8],

    [2, 4, 6]

];


/* Cell click */

cells.forEach(cell => {

    cell.addEventListener("click", () => {

        const index = cell.dataset.index;

        if (board[index] !== "" || gameOver) {
            return;
        }

        makeMove(index, currentPlayer);

        if (checkGame()) {
            return;
        }

        switchPlayer();

        /* AI move */

        if (aiMode && currentPlayer === "O" && !gameOver) {

            setTimeout(() => {

                aiMove();

            }, 400);

        }

    });

});


/* Make move */

function makeMove(index, player) {

    board[index] = player;

    cells[index].textContent = player;

    cells[index].classList.add(
        player.toLowerCase()
    );

}


/* Switch player */

function switchPlayer() {

    currentPlayer =
        currentPlayer === "X"
        ? "O"
        : "X";

    statusText.textContent =
        `Player ${currentPlayer}'s Turn`;

}


/* Check game */

function checkGame() {

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            gameOver = true;

            pattern.forEach(index => {

                cells[index].classList.add("winner");

            });

            const winner = board[a];

            resultText.textContent =
                `🎉 Player ${winner} Wins!`;

            statusText.textContent =
                "Game Over";

            if (winner === "X") {

                scoreX++;

                scoreXElement.textContent =
                    scoreX;

            } else {

                scoreO++;

                scoreOElement.textContent =
                    scoreO;

            }

            return true;
        }
    }


    /* Draw */

    if (!board.includes("")) {

        gameOver = true;

        resultText.textContent =
            "🤝 It's a Draw!";

        statusText.textContent =
            "Game Over";

        scoreDraw++;

        scoreDrawElement.textContent =
            scoreDraw;

        return true;
    }

    return false;
}


/* AI move */

function aiMove() {

    const emptyCells = board
        .map((value, index) =>
            value === "" ? index : null
        )
        .filter(index => index !== null);


    if (emptyCells.length === 0) {
        return;
    }


    /*
       Simple AI:
       1. Try to win
       2. Block player
       3. Choose random cell
    */

    let move = findWinningMove("O");

    if (move === null) {

        move = findWinningMove("X");

    }

    if (move === null) {

        /* Prefer center */

        if (board[4] === "") {

            move = 4;

        } else {

            move =
                emptyCells[
                    Math.floor(
                        Math.random() *
                        emptyCells.length
                    )
                ];

        }

    }


    makeMove(move, "O");

    if (checkGame()) {
        return;
    }

    currentPlayer = "X";

    statusText.textContent =
        "Player X's Turn";

}


/* Find winning move */

function findWinningMove(player) {

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        const values = [
            board[a],
            board[b],
            board[c]
        ];

        const playerCount =
            values.filter(
                value => value === player
            ).length;

        const emptyCount =
            values.filter(
                value => value === ""
            ).length;

        if (
            playerCount === 2 &&
            emptyCount === 1
        ) {

            if (board[a] === "") return a;

            if (board[b] === "") return b;

            if (board[c] === "") return c;

        }

    }

    return null;
}


/* Restart */

restartButton.addEventListener(
    "click",
    restartGame
);


function restartGame() {

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    currentPlayer = "X";

    gameOver = false;

    statusText.textContent =
        "Player X's Turn";

    resultText.textContent = "";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });

}


/* Two player mode */

playerModeButton.addEventListener(
    "click",
    () => {

        aiMode = false;

        playerModeButton.classList.add(
            "active"
        );

        aiModeButton.classList.remove(
            "active"
        );

        restartGame();

    }
);


/* AI mode */

aiModeButton.addEventListener(
    "click",
    () => {

        aiMode = true;

        aiModeButton.classList.add(
            "active"
        );

        playerModeButton.classList.remove(
            "active"
        );

        restartGame();

    }
);