// Selecting elements from the page
const cards = document.querySelectorAll(".card");
const timeTag = document.querySelector(".time b");
const flipsTag = document.querySelector(".flips b");
const refreshBtn = document.querySelector(".details button");

// Initializing game variables
const maxTime = 20;
let timeLeft = maxTime;
let flips = 0;
let matchedCard = 0;
let disableDeck = false;
let isPlaying = false;
let cardOne, cardTwo, timer;

// Function to initialize the timer
function initTimer() {
    if (timeLeft <= 0) {
        clearInterval(timer);
        disableDeck = true;
        return;
    }

    timeLeft--;
    timeTag.innerText = timeLeft;

    if (timeLeft === 0) {
        clearInterval(timer);
        disableDeck = true;
    }
}

// Function to handle two flipped cards
function matchCards(img1, img2) {
    if (img1 === img2) {
        // If the images match, keep both cards flipped
        matchedCard++;

        cardOne.removeEventListener("click", flipCard);
        cardTwo.removeEventListener("click", flipCard);

        cardOne = null;
        cardTwo = null;
        disableDeck = false;

        // Stop the timer after all six pairs have been matched
        if (matchedCard === 6) {
            clearInterval(timer);
            disableDeck = true;
        }
    } else {
        // If they do not match, briefly show both and then flip them back
        setTimeout(() => {
            if (cardOne && cardTwo) {
                cardOne.classList.remove("flip", "shake");
                cardTwo.classList.remove("flip", "shake");
            }

            cardOne = null;
            cardTwo = null;
            disableDeck = false;
        }, 1000);
    }
}

// Function to handle a card being flipped
function flipCard(event) {
    const clickedCard = event.currentTarget;

    // Do not allow more cards to be flipped when the game is locked or over
    if (disableDeck || clickedCard === cardOne ||
        clickedCard.classList.contains("flip") || timeLeft <= 0 ||
        matchedCard === 6) {
        return;
    }

    // Start the timer on the first card flip
    if (!isPlaying) {
        isPlaying = true;
        timer = setInterval(initTimer, 1000);
    }

    // Count each card flip
    flips++;
    flipsTag.innerText = flips;

    clickedCard.classList.add("flip");

    // Store the first selected card
    if (!cardOne) {
        cardOne = clickedCard;
        return;
    }

    // Store the second selected card and temporarily lock the deck
    cardTwo = clickedCard;
    disableDeck = true;

    const cardOneImg = cardOne.querySelector(".back-view img").src;
    const cardTwoImg = cardTwo.querySelector(".back-view img").src;

    matchCards(cardOneImg, cardTwoImg);
}

// Function to shuffle cards and reset the game
function shuffleCard() {
    // Reset all game values
    timeLeft = maxTime;
    flips = 0;
    matchedCard = 0;
    cardOne = null;
    cardTwo = null;
    disableDeck = false;
    isPlaying = false;

    clearInterval(timer);

    timeTag.innerText = timeLeft;
    flipsTag.innerText = flips;

    // Make six matching pairs
    const arr = [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6];

    // Shuffle the image order
    arr.sort(() => Math.random() - 0.5);

    cards.forEach((card, index) => {
        card.classList.remove("flip", "shake");

        const imgTag = card.querySelector(".back-view img");
        imgTag.src = `images/img-${arr[index]}.png`;

        // Make sure every card can be clicked in a new game
        card.removeEventListener("click", flipCard);
        card.addEventListener("click", flipCard);
    });
}

// Start the game and connect the Refresh button
shuffleCard();
refreshBtn.addEventListener("click", shuffleCard);
