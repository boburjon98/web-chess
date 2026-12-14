const chess = new Chess();
const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
let selected = null;
let legalTargets = new Set();

const unicode = {
  wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
  bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
};

function sqName(r, c) {
  return "abcdefgh"[c] + (8 - r);
}

function render() {
  boardEl.innerHTML = "";
  const board = chess.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const name = sqName(r, c);
      const sq = document.createElement("div");
      sq.className = `sq ${(r + c) % 2 ? "dark" : "light"}`;
      if (selected === name) sq.classList.add("selected");
      if (legalTargets.has(name)) sq.classList.add("dest");
      const p = board[r][c];
      if (p) sq.textContent = unicode[p.color + p.type.toUpperCase()];
      sq.addEventListener("click", () => onClick(name));
      boardEl.appendChild(sq);
    }
  }
  if (chess.in_checkmate()) statusEl.textContent = "Checkmate";
  else if (chess.in_draw()) statusEl.textContent = "Draw";
  else if (chess.in_check()) statusEl.textContent = (chess.turn() === "w" ? "White" : "Black") + " in check";
  else statusEl.textContent = (chess.turn() === "w" ? "White" : "Black") + " to move";
}

function onClick(name) {
  if (selected) {
    const tryMove = chess.move({ from: selected, to: name, promotion: "q" });
    selected = null;
    legalTargets = new Set();
    if (!tryMove) {
      pick(name);
      return;
    }
    render();
    return;
  }
  pick(name);
}

function pick(name) {
  const moves = chess.moves({ square: name, verbose: true });
  if (!moves.length) {
    selected = null;
    legalTargets = new Set();
    render();
    return;
  }
  selected = name;
  legalTargets = new Set(moves.map((m) => m.to));
  render();
}

document.getElementById("reset").addEventListener("click", () => {
  chess.reset();
  selected = null;
  legalTargets = new Set();
  render();
});

render();
