// SET UP
// an array to generate random words
var words = ["rabbit", "snail", "airport", "carrots", "river", "mountain", "house", "mitten", "crown", "volleyball", "bird", "volcano", "fireman", "science", "window", "ground", "muscle",
"earth", "toothpaste", "daughter", "tongue", "popcorn", "lunch", "exercise", "carve", "stamp", "program", "haircut", "brush", "spell", "thirty", "twenty", "forty", "fifty",
"sixty", "seventy", "eighty", "ninety", "hundred"];
// generate a random word from the words array
var word = words[Math.floor(Math.random() * words.length)];

//set up the answer array, shwong the number of letters in the word.
var answerArray = [];

//Each letter is represented by an '_'. we map out the initial field
for (let i = 0; i <word.length; i++) {
    answerArray[i] = "_";
}

// count the letters still to be found
var remainingLetters = word.length;
var lives = 6;
var wrongLetters = [];

// MAIN GAME LOOP: stop when the word is found or the lives run out
while (remainingLetters > 0 && lives > 0) {
    var guess = prompt(
        answerArray.join(" ") +
        "\nLives left: " + lives +
        "\nWrong letters: " + wrongLetters.join(", ") +
        "\n\nGuess a letter, or Cancel to give up"
    );

    if (guess === null) {
        break;
    }
    guess = guess.toLowerCase();

    if (!/^[a-z]$/.test(guess)) {
        alert("Please type a single letter");
    } else if (answerArray.includes(guess) || wrongLetters.includes(guess)) {
        alert("You already guessed " + guess);
    } else if (word.includes(guess)) {
        for (let i = 0; i < word.length; i++) {
            if (word[i] === guess) {
                answerArray[i] = guess;
                remainingLetters--;
            }
        }
    } else {
        wrongLetters.push(guess);
        lives--;
    }
}

if (remainingLetters === 0) {
    alert("Yay! You've got it right! The word is " + word);
} else {
    alert("Game over! The word was " + word);
}
