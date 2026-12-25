let lettersContainer = document.querySelector(".letters");
let letters = "abcdefghijklmnopqrstuvwxyz";
let splitLetters = Array.from(letters);

splitLetters.forEach((letter) => {
  let span = document.createElement("span");
  span.className = "created";
  let theLetter = document.createTextNode(letter);
  span.appendChild(theLetter);
  lettersContainer.appendChild(span);
});

const words = {
  programming: ["php", "scala", "javascript", "r", "go", "python", "reactjs"],
  movies: ["Frozen", "Parasite", "Breaking Bad", "coco", "memento"],
  ["famous people"]: ["messi", "ronaldo", "crespo", "newton", "karim"],
  countries: [
    "Egypt",
    "Qatar",
    "Syria",
    "saudi arabia",
    "Iraq",
    "Morocco",
    "palestina",
  ],
};

let allKeys = Object.keys(words);
let RandomPropNumber = Math.floor(Math.random() * allKeys.length); //generate property from 4
let RandomPropName = allKeys[RandomPropNumber];
let RandomPropValue = words[RandomPropName];
let RandomValueNumber = Math.floor(Math.random() * RandomPropValue.length);
let RandomValueVal = RandomPropValue[RandomValueNumber];

//set type of category
document.querySelector(".category span").innerHTML = RandomPropName;

let GuessContainer = document.querySelector(".letters-guess");
let letterAndSpace = Array.from(RandomValueVal);
console.log(letterAndSpace);

letterAndSpace.forEach((letter) => {
  let emptySpan = document.createElement("span");
  if (letter === " ") {
    emptySpan.className = "with-space";
  }
  GuessContainer.appendChild(emptySpan);
});
//select all spans
let spanAll = document.querySelectorAll(".letters-guess span ");

let wrongLevel = 0;

let theDraw = document.querySelector(".hangman-draw");

document.addEventListener("click", (e) => {
  //set status
  let Status = false;

  if (e.target.className === "created") {
    e.target.classList.add("clicked");

    let chosenWord = Array.from(RandomValueVal.toLowerCase());
    let clickedLetter = e.target.innerHTML.toLowerCase();

    chosenWord.forEach((wordLetter, wordIndex) => {
      if (clickedLetter == wordLetter) {
        Status = true;
        spanAll[wordIndex].innerHTML = clickedLetter;
      }
    });

    if (Status === false) {
      wrongLevel++;
      theDraw.classList.add(`wrongLevel-${wrongLevel}`);
      document.getElementById("fail").play();
      if (wrongLevel === 8) {
        endGame();
        lettersContainer.classList.add("finished");
      }
    } else {
      document.getElementById("sucess").play();

      let isWin = Array.from(spanAll).every(
        (span, i) => RandomValueVal[i] === " " || span.innerHTML !== "",
      );

      if (isWin) {
        sucess();
        lettersContainer.classList.add("finished");
      }
    }
  }
});

function endGame() {
  let div = document.createElement("div");
  div.className = "popup";
  let textDiv = document.createTextNode(
    `Game Over, The Word Is ${RandomValueVal}`,
  );
  div.appendChild(textDiv);
  document.body.append(div);
}

function sucess() {
  let div = document.createElement("div");
  div.className = "sucess";
  let textDiv = document.createTextNode(`Congratulation, You Win ! `);
  div.appendChild(textDiv);
  document.body.append(div);
}
