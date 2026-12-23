// game-page.js --- IGNORE ---
// 1. DOM Elements (matching your game-page.html)
const board = document.getElementById("game-board");
const counterEl = document.getElementById("counter");
const timerEl = document.getElementById("timer");
const messageEl = document.getElementById("message");
const restartBtn = document.getElementById("restart");

const API_URL = "http://localhost:3000/api/cards";

// 2. Game State
let cardsData = [];
let deck = [];
let flippedCards = []; // holds the 1 or 2 currently flipped card elements
let matchedPairs = 0;
let reveals = 0;
let isLocked = false; // prevents clicking a 3rd card while waiting to flip back
let timerId = null;
let secondsElapsed = 0;
let gameStarted = false;

// 3. Helper: Fisher-Yates Shuffle
function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 4. Timer Functions
function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function startTimer() {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    secondsElapsed++;
    timerEl.textContent = formatTime(secondsElapsed);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// 5. Render the Board
function createCardElement(card) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card";
  button.dataset.name = card.name;
  button.setAttribute("aria-label", "Hidden card");

  // Matches the --card-color CSS variable in your game-page.css
  button.style.setProperty("--card-color", card.color);

  button.innerHTML = `
    <div class="card-inner">
      <div class="card-back">
        <span class="card-symbol">✦</span>
      </div>
      <div class="card-front">
        <span aria-hidden="true">${card.symbol}</span>
      </div>
    </div>
  `;

  button.addEventListener("click", () => handleCardClick(button, card));
  return button;
}

function buildBoard() {
  board.innerHTML = "";
  deck = shuffle([...cardsData, ...cardsData]);

  deck.forEach((card) => {
    board.appendChild(createCardElement(card));
  });
}

// 6. Game Logic
function handleCardClick(cardEl, card) {
  if (isLocked) return;
  if (cardEl.classList.contains("flipped")) return;

  if (!gameStarted) {
    gameStarted = true;
    startTimer();
    messageEl.textContent = "Find all matching pairs.";
  }

  cardEl.classList.add("flipped");
  cardEl.setAttribute("aria-label", card.name);
  flippedCards.push(cardEl);

  reveals++;
  counterEl.textContent = String(reveals).padStart(2, "0");

  if (flippedCards.length === 2) {
    checkForMatch();
  }
}

function checkForMatch() {
  const [first, second] = flippedCards;
  const isMatch = first.dataset.name === second.dataset.name;

  if (isMatch) {
    first.disabled = true;
    second.disabled = true;
    flippedCards = [];
    matchedPairs++;

    if (matchedPairs === cardsData.length) {
      stopTimer();
      messageEl.textContent = `You won in ${reveals} reveals and ${formatTime(secondsElapsed)}!`;
    } else {
      messageEl.textContent = "Match found!";
    }
  } else {
    isLocked = true;
    messageEl.textContent = "Not a match. Try again.";

    setTimeout(() => {
      first.classList.remove("flipped");
      second.classList.remove("flipped");
      first.setAttribute("aria-label", "Hidden card");
      second.setAttribute("aria-label", "Hidden card");
      flippedCards = [];
      isLocked = false;
    }, 850);
  }
}

// 7. Reset & Restart
function resetGame() {
  stopTimer();
  secondsElapsed = 0;
  reveals = 0;
  matchedPairs = 0;
  flippedCards = [];
  isLocked = false;
  gameStarted = false;

  counterEl.textContent = "00";
  timerEl.textContent = "00:00";
  messageEl.textContent = "Pick any card to start.";

  if (cardsData.length > 0) {
    buildBoard();
  }
}

restartBtn.addEventListener("click", resetGame);

// 8. Fetch cards from backend & start
async function initGame() {
  try {
    messageEl.textContent = "Loading cards...";
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Failed to load cards from server");

    cardsData = await response.json();
    resetGame();
  } catch (error) {
    console.error(error);
    messageEl.textContent =
      "Could not connect to server (is server.js running?).";
  }
}

initGame();
