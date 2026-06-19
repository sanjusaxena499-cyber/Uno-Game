// const colors = ["red", "blue", "green", "yellow"];
// const deck = [];

// let unoCalled = false;

// // Deck banao
// for (let color of colors) {
//     for (let number = 0; number <= 9; number++) {
//         deck.push({
//             color: color,
//             value: number
//         });
//     }
// }
// for (let color of colors) {
//     deck.push({
//         color: color,
//         value: "Skip"
//     });
// }

// for (let color of colors) {
//     deck.push({
//         color: color,
//         value: "+2"
//     });
// }

// for (let i = 0; i < 4; i++) {
//     deck.push({
//         color: "black",
//         value: "Wild+4"
//     });
// }

// for (let color of colors) {
//     deck.push({
//         color: color,
//         value: "Reverse"
//     });
// }

// // Shuffle function
// function shuffle(cards) {
//     for (let i = cards.length - 1; i > 0; i--) {
//         const j = Math.floor(Math.random() * (i + 1));

//         [cards[i], cards[j]] = [cards[j], cards[i]];
//     }
// }

// // Deck shuffle karo
// shuffle(deck);

// // Player ko 7 cards do
// const playerHand = deck.splice(0, 7);

// const computerHand = deck.splice(0, 7);

// // Table ka top card
// const topCard = deck.splice(0, 1)[0];

// console.log("Player Cards:", playerHand);
// console.log("Top Card:", topCard);

// // Cards screen par dikhao
// const cardsDiv = document.getElementById("cards");

// playerHand.forEach(card => {

//     const cardElement = document.createElement("div");

//     cardElement.classList.add("card");

//     cardElement.style.background = card.color;

//     cardElement.innerText = card.value;

//     cardsDiv.appendChild(cardElement);

// });

// const topCardDiv = document.getElementById("top-card");

// topCardDiv.style.background = topCard.color;
// topCardDiv.innerText = topCard.value;

// function renderCards() {

//     cardsDiv.innerHTML = "";

//     playerHand.forEach((card, index) => {

//         const cardElement = document.createElement("div");

//         cardElement.classList.add("card");

//         if(card.color === "red")
//         cardElement.style.background = "#e53935";

//         if(card.color === "blue")
//         cardElement.style.background = "#3498db";

//         if(card.color === "green")
//         cardElement.style.background = "#43a047";

//         if(card.color === "yellow")
//         cardElement.style.background = "#fdd835";

//         if(card.color === "black")
//         cardElement.style.background = "#2c3e50";
    
//         let displayValue = card.value;

//         if(card.value === "Skip")
//     displayValue = "⊘";

//         if(card.value === "+2")
//     displayValue = "+2";

//         if(card.value === "Wild")
//     displayValue = "★";

//     if(card.value === "Wild+4")
//     displayValue = "+4";

//     if(card.value === "Reverse")
//     displayValue = "↳↰";


//         cardElement.innerHTML = `
//         <span class="corner top">${displayValue}</span>
//         <span class="center">${displayValue}</span>
//         <span class="corner bottom">${displayValue}</span>
//         `;

//         cardElement.addEventListener("click", () => {
//             playCard(index);
//         });

//         cardsDiv.appendChild(cardElement);

//     });

// }

// function playCard(index) {

//     const selectedCard = playerHand[index];

//     const canPlay =
//     selectedCard.color === topCard.color ||
//     selectedCard.value === topCard.value ||
//     selectedCard.value === "Wild" ||
//     selectedCard.value === "Wild+4";

//     if (canPlay) {

//         topCard.color = selectedCard.color;
//         topCard.value = selectedCard.value;

//         if (selectedCard.value === "Wild+4") {

//     const chosenColor = prompt(
//         "Choose color: red, blue, green, yellow"
//     );

//     topCard.color = chosenColor;
//     topCard.value = "Wild+4";

//     for(let i = 0; i < 4; i++) {
//         if(deck.length > 0)
//             computerHand.push(deck.pop());
//     }

//     document.getElementById("computer-count").innerText =
//         computerHand.length;

//     alert("Computer draws 4 cards!");
// }
        
//         if (selectedCard.value === "+2") {

//     alert("Computer draws 2 cards!");

//     if (deck.length > 0) computerHand.push(deck.pop());
//     if (deck.length > 0) computerHand.push(deck.pop());

//     document.getElementById("computer-count").innerText =
//         computerHand.length;
// }

//     if (selectedCard.value === "Skip") {

//         alert("Bot Turn Skipped!");

//         playerHand.splice(index, 1);

//         renderCards();

//         return;
// }

//         playerHand.splice(index, 1);

//         if (playerHand.length === 1 && !unoCalled) {

//     alert("UNO bolna bhool gaye! 2 cards penalty.");

//     if (deck.length > 0) playerHand.push(deck.pop());
//     if (deck.length > 0) playerHand.push(deck.pop());

// }

//     if (playerHand.length !== 1) {
//     unoCalled = false;
// }

//         topCardDiv.style.background = topCard.color;
//         topCardDiv.innerText = topCard.value;



//         renderCards();
        
//         if(selectedCard.value === "Wild+4"){
//     renderCards();
//     return;
// }

//         setTimeout(computerTurn, 1000);

//         if (playerHand.length === 0) {
//             alert("You Win!");
//         }

//     } else {

//         alert("Wrong Move!");

//     }

// }

// function computerTurn() {

//     for (let i = 0; i < computerHand.length; i++) {

//         const card = computerHand[i];

//         const canPlay =
//             card.color === topCard.color ||
//             card.value === topCard.value;

//         if (canPlay) {

//             topCard.color = card.color;
//             topCard.value = card.value;

//             if (card.value === "+2") {

//     alert("Computer played +2!");

//     if (deck.length > 0) playerHand.push(deck.pop());
//     if (deck.length > 0) playerHand.push(deck.pop());

//     renderCards();
// }

//             computerHand.splice(i, 1);

//             topCardDiv.style.background = topCard.color;
//             topCardDiv.innerText = topCard.value;

//             document.getElementById("computer-count").innerText =
//                 computerHand.length;

//             if (computerHand.length === 0) {
//                 alert("Computer Wins!");
//             }

//             return;
//         }
//     }

//     if (deck.length > 0) {
//         computerHand.push(deck.pop());
//     }

//     document.getElementById("computer-count").innerText =
//         computerHand.length;
// }

// renderCards();

// document.getElementById("draw-btn").addEventListener("click", () => {

//     if (deck.length > 0) {

//         playerHand.push(deck.pop());

//         renderCards();

//     } else {

//         alert("Deck is empty!");

//     }

// });

// document.getElementById("uno-btn").addEventListener("click", () => {

//     if (playerHand.length === 2) {

//         unoCalled = true;

//         alert("UNO!");

//     } else {

//         alert("UNO tab bol sakte ho jab 2 card bacha ho!");

//     }

// });

const colors = ["red", "blue", "green", "yellow"];
const deck = [];

let currentPlayer = "Player";
let unoCalled = false;
let playerTurn = true;
let direction = 1; // 🔥 reverse system

// Deck banao
for (let color of colors) {
    for (let number = 0; number <= 9; number++) {
        deck.push({ color, value: number });
    }
}

for (let color of colors) {
    deck.push({ color, value: "Skip" });
    deck.push({ color, value: "+2" });
    deck.push({ color, value: "Reverse" });
}

for (let i = 0; i < 4; i++) {
    deck.push({ color: "black", value: "+4" });
}

// Shuffle
function shuffle(cards) {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
}
shuffle(deck);

// Hands
const playerHand = deck.splice(0, 7);
const computerHand = deck.splice(0, 7);
const topCard = deck.splice(0, 1)[0];

// UI refs
const cardsDiv = document.getElementById("cards");
const topCardDiv = document.getElementById("top-card");

// render
function renderCards() {
    cardsDiv.innerHTML = "";

    playerHand.forEach((card, index) => {
        const cardElement = document.createElement("div");
        cardElement.classList.add("card");

        const colorsMap = {
            red: "#e53935",
            blue: "#3498db",
            green: "#43a047",
            yellow: "#fdd835",
            black: "#2c3e50"
        };

        cardElement.style.background = colorsMap[card.color] || "white";

        let displayValue = card.value;
        if (card.value === "Skip") displayValue = "⊘";
        if (card.value === "+2") displayValue = "+2";
        if (card.value === "Reverse") displayValue = "↺";
        if (card.value === "+4") displayValue = "+4";

        cardElement.innerHTML = `
        <span class="corner top">${displayValue}</span>
        <span class="center">${displayValue}</span>
        <span class="corner bottom">${displayValue}</span>
        `;

        cardElement.addEventListener("click", () => {
            if (playerTurn) playCard(index);
        });

        cardsDiv.appendChild(cardElement);
    });

    topCardDiv.style.background =
        topCard.color === "black"
            ? "#2c3e50"
            : topCard.color;

            let topDisplayValue = topCard.value;

if (topCard.value === "Skip") topDisplayValue = "⊘";
if (topCard.value === "+2") topDisplayValue = "+2";
if (topCard.value === "Reverse") topDisplayValue = "↺";
if (topCard.value === "+4") topDisplayValue = "+4";


        topCardDiv.innerHTML = `
    <span class="corner top">${topDisplayValue}</span>
    <span class="center">${topDisplayValue}</span>
    <span class="corner bottom">${topDisplayValue}</span>
`;

        topCardDiv.innerHTML = `
<span class="corner top">${topCard.value}</span>
<span class="center">${topCard.value}</span>
<span class="corner bottom">${topCard.value}</span>
`;

    document.getElementById("computer-count").innerText =
        computerHand.length;

        document.getElementById("deck-count").innerText =
    deck.length;
}



// PLAY CARD
function playCard(index) {

    const clickedCard =
    document.querySelectorAll("#cards .card")[index];

    clickedCard.classList.add("playing");


    const selectedCard = playerHand[index];

    const canPlay =
        selectedCard.color === topCard.color ||
        selectedCard.value === topCard.value ||
        selectedCard.color === "black";

    if (!canPlay) {
        alert("Wrong Move!");
        return;
    }

    playerHand.splice(index, 1);

    topCard.color = selectedCard.color;
    topCard.value = selectedCard.value;

    // 🔥 SPECIAL CARDS
    if (selectedCard.value === "Reverse") {

    alert("Reverse Played! Computer Skipped!");

    renderCards();

    if (playerHand.length === 0) {
        alert("🎉 You Win!");
    }

    return;
    }

    if (selectedCard.value === "Skip") {

    alert("Computer Skipped!");

    renderCards();

    if (playerHand.length === 0) {
        alert("🎉 You Win!");
    }

    return;
    }

    if (selectedCard.value === "+2") {
        for (let i = 0; i < 2; i++) computerHand.push(deck.pop());
        alert("Computer Draws +2");
    }

    if (selectedCard.value === "+4") {
        const chosenColor = prompt("Choose color: red, blue, green, yellow");
        topCard.color = chosenColor;

        for (let i = 0; i < 4; i++) computerHand.push(deck.pop());
        alert("Computer Draws +4");
    }

    unoCheck(playerHand);

    renderCards();

    if (playerHand.length === 0) {
        alert("🎉 You Win!");
        return;
    }

    playerTurn = false;
    setTimeout(computerTurn, 1000);
}

// COMPUTER TURN
function computerTurn() {
    for (let i = 0; i < computerHand.length; i++) {
        const card = computerHand[i];

        const canPlay =
            card.color === topCard.color ||
            card.value === topCard.value ||
            card.color === "black";

        if (canPlay) {
            computerHand.splice(i, 1);

            topCard.color = card.color;
            topCard.value = card.value;

            if (card.value === "Reverse") {

            alert("Computer Played Reverse!");

            setTimeout(computerTurn, 1000);

            renderCards();

            return;
            }

            if (card.value === "Skip") {

            alert("Your Turn Skipped!");

            setTimeout(computerTurn, 1000);

            renderCards();

            return;
            }

            if (card.value === "+2") {
                for (let j = 0; j < 2; j++) playerHand.push(deck.pop());
            }

            if (card.value === "+4") {
                topCard.color = colors[Math.floor(Math.random() * 4)];
                for (let j = 0; j < 4; j++) playerHand.push(deck.pop());
            }

            renderCards();

            if (computerHand.length === 0) {
                alert("💀 Computer Wins!");
                return;
            }

            playerTurn = true;
            renderCards();
            return;
        }
    }

    // draw card
    computerHand.push(deck.pop());
    playerTurn = true;
    renderCards();
}

// UNO check
function unoCheck(hand) {
    if (hand.length === 1 && !unoCalled) {
        alert("UNO miss! +2 penalty");
        hand.push(deck.pop(), deck.pop());
    }
}

// BUTTONS
document.getElementById("draw-btn").addEventListener("click", () => {
    if (!playerTurn) return;

     if (deck.length > 0) {
    playerHand.push(deck.pop());
} else {
    alert("Deck Empty!");
    return;
}

    playerTurn = false;
    renderCards();
    setTimeout(computerTurn, 1000);
});

document.getElementById("uno-btn").addEventListener("click", () => {
    if (playerHand.length === 2) {
        
unoCalled = true;

setTimeout(() => {
    unoCalled = false;
}, 5000);

        alert("UNO!");
    } else {
        alert("UNO only when 2 cards left!");
    }
});

// start
renderCards();

const turnText = document.getElementById("turn-text");

if (turnText) {
    turnText.innerText =
        playerTurn ? "🟢 Your Turn" : "🔴 Computer Turn";
}