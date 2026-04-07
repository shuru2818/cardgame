// let gameboard = document.getElementById("gameboard");
// let easy =  document.getElementById("easy");
// let medium =  document.getElementById("medium");
// let hard =  document.getElementById("hard");
// let refreshbtn = document.getElementById("refreshbtn");
// let scoreid = document.getElementById("score");
// let highscoreid = document.getElementById("Highscore");
// let timer = document.getElementById("timer");
// let startBtn = document.getElementById("startGame");
// let movesid = document.getElementById("moves");


// let currlevel = "easy";
// let flippedCards = [];
// let preventClick = false;
// let score = 0;
// let highscore = 0;
// highscoreid.textContent = highscore;
// let timeLeft;
// let timerInterval;
// let totalTime;
// let gameStarted = false;
// let moves = 0;


// function generateCards(level){
//   currlevel = level;
//   gameboard.innerHTML="";
//   flippedCards = [];
//   preventClick = false;
//   score = 0;
//   scoreid.textContent = score;
//   highscore = localStorage.getItem("highscore_" + level) || 0;
//   highscoreid.textContent = highscore;


//   let numbers;

//   if(level === "easy"){
//     numbers = [2,4,6,8];
//     timeLeft = 30;
//     totalTime = 30;
//   }else if(level === "medium"){
//     numbers = [2,4,6,8,10,12,14,16];
//     timeLeft = 45;
//     totalTime = 45;
//   }else if(level === "hard"){
//     numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
//     timeLeft = 60;
//     totalTime = 60;
//   }
//   timer.textContent = timeLeft;

//   // TIMER part

//     clearInterval(timerInterval);

//     timerInterval = setInterval(()=>{
//       timeLeft--;
//       timer.textContent = timeLeft;

//       if(timeLeft == 0){
//         clearInterval(timerInterval);
//         alert("Game Over. Try Again")
//         generateCards(currlevel);
//       }
//     }, 1000)


//   //total cards value
//   let cardvalues = [...numbers, ...numbers];
  
//   //shuffle
//   for(let i=0; i<cardvalues.length; i++){
//     let index = Math.floor(Math.random() * cardvalues.length);
//     let temp = cardvalues[i];
//     cardvalues[i] = cardvalues[index];
//     cardvalues[index] = temp;

//   }
  

//   //numbers on card
//   cardvalues.forEach(num=>{
//     const card = document.createElement("div");
//     card.classList.add("card");
//     // card.textContent= "?"
//     card.dataset.value = num;

//     card.innerHTML=`
//     <div class="card-inner">
//     <div class="card-front">⭐</div>
//     <div class="card-back">${num}</div>
//   </div>`
    
//     //flipping cards
//     card.addEventListener("click", ()=>{
//       if(preventClick) return;  
//       if(flippedCards.includes(card) || card.classList.contains("matched")) return; 
      
//       card.classList.add("flipped");
//       flippedCards.push(card);

//       if(flippedCards.length === 2){
//         const [card1, card2] = flippedCards;

//         if(card1.dataset.value === card2.dataset.value){
//           card1.classList.add("matched");
//           card2.classList.add("matched");
//           score++;
//           scoreid.textContent = score;

//           if(score == numbers.length){
//             clearInterval(timerInterval);
//             alert("You Won the match");

//             let timeTaken = totalTime - timeLeft;

//             if(highscore == 0 || timeTaken < highscore){
//               highscore = timeTaken;
//               highscoreid.textContent = highscore + "sec";
//               localStorage.setItem(`highscore_${currlevel}`, highscore);
//             }
//           }

//           flippedCards = []; 
          
//         } else {
          
//           preventClick = true;
//           setTimeout(()=>{
//             card1.classList.remove("flipped");
//             card2.classList.remove("flipped");
//             flippedCards = [];
//             preventClick = false;
//           }, 1000);
//         }
//       }
      
//     })

//     gameboard.append(card);

//   })
// }

// easy.addEventListener("click",()=> generateCards("easy"));
// medium.addEventListener("click",()=> generateCards("medium"));
// hard.addEventListener("click",()=> generateCards("hard"));

// refreshbtn.addEventListener("click", ()=> generateCards(currlevel));





let gameboard = document.getElementById("gameboard");
let easy = document.getElementById("easy");
let medium = document.getElementById("medium");
let hard = document.getElementById("hard");
let refreshbtn = document.getElementById("refreshbtn");

let startBtn = document.getElementById("startGame");

let scoreid = document.getElementById("score");
let highscoreid = document.getElementById("Highscore");
let timer = document.getElementById("timer");
let movesid = document.getElementById("moves");

let currlevel = "easy";
let flippedCards = [];
let preventClick = false;
let score = 0;
let highscore = 0;
let moves = 0;

let gameStarted = false;

highscoreid.textContent = highscore;

let timeLeft;
let timerInterval;
let totalTime;

//  GENERATE CARDS  
function generateCards(level) {
  currlevel = level;
  gameboard.innerHTML = "";
  flippedCards = [];
  preventClick = false;
  score = 0;
  moves = 0;
  gameStarted = false;

  scoreid.textContent = score;
  movesid.textContent = moves;

  startBtn.disabled = false;

  highscore = localStorage.getItem("highscore_" + level) || 0;
  highscoreid.textContent = highscore;

  let numbers;

  if (level === "easy") {
    numbers = [2, 4, 6, 8];
    timeLeft = 30;
    totalTime = 30;
  } else if (level === "medium") {
    numbers = [2, 4, 6, 8, 10, 12, 14, 16];
    timeLeft = 45;
    totalTime = 45;
  } else if (level === "hard") {
    numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
    timeLeft = 60;
    totalTime = 60;
  }

  timer.textContent = timeLeft;
  clearInterval(timerInterval);

  let cardvalues = [...numbers, ...numbers];

  // shuffle
  for (let i = 0; i < cardvalues.length; i++) {
    let index = Math.floor(Math.random() * cardvalues.length);
    let temp = cardvalues[i];
    cardvalues[i] = cardvalues[index];
    cardvalues[index] = temp;
  }

  // create cards
  cardvalues.forEach((num) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = num;

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">⭐</div>
        <div class="card-back">${num}</div>
      </div>
    `;

    // click
    card.addEventListener("click", () => {
      if (!gameStarted) return; //only after start
      if (preventClick) return;
      if (flippedCards.includes(card) || card.classList.contains("matched")) return;

      card.classList.add("flipped");
      flippedCards.push(card);

      if (flippedCards.length === 2) {
        moves++;
        movesid.textContent = moves;

        const [card1, card2] = flippedCards;

        if (card1.dataset.value === card2.dataset.value) {
          card1.classList.add("matched");
          card2.classList.add("matched");

          score++;
          scoreid.textContent = score;

          if (score == numbers.length) {
            clearInterval(timerInterval);
            alert("🎉 You Won!");

            let timeTaken = totalTime - timeLeft;

            if (highscore == 0 || timeTaken < highscore) {
              highscore = timeTaken;
              highscoreid.textContent = highscore + " sec";
              localStorage.setItem(`highscore_${currlevel}`, highscore);
            }
          }

          flippedCards = [];
        } else {
          preventClick = true;
          setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            flippedCards = [];
            preventClick = false;
          }, 800);
        }
      }
    });

    gameboard.append(card);
  });
}

// START GAME  
startBtn.addEventListener("click", () => {
  if (gameStarted) return;

  gameStarted = true;
  startBtn.disabled = true;

  timerInterval = setInterval(() => {
    timeLeft--;
    timer.textContent = timeLeft;

    if (timeLeft === 0) {
      clearInterval(timerInterval);
      alert("⏳ Game Over!");
      generateCards(currlevel);
    }
  }, 1000);
});

// LEVEL BUTTONS 
easy.addEventListener("click", () => generateCards("easy"));
medium.addEventListener("click", () => generateCards("medium"));
hard.addEventListener("click", () => generateCards("hard"));

//  REFRESH  
refreshbtn.addEventListener("click", () => generateCards(currlevel));

// Initialize with Easy level on page load
generateCards("easy");

