const input = document.getElementById("text-input");
const button = document.getElementById("check-btn");
const result = document.getElementById("result");

function getUserInput() {
  const word = input.value.trim();
  return word;
}

function emptyChecker(word) {
  if (word == "") {
    return true;
  }
  return false;
}

function wordLower(word) {
  const loweredWord = word.toLowerCase();
  return loweredWord;
}

function wordCleaner(word) {
  const cleanWord = word.replace(/[^a-z0-9]/g, "");
  return cleanWord;
}

function wordReverse(word) {
  const reverseWord = word.split("").reverse().join("");
  return reverseWord;
}

function palindromeChecker(word, reversedWord) {
  return word == reversedWord;
}

function resultOutput(r) {
  if (r == "true") {
    result.innerText = "Yes! this is a Palindrome.";
  } else if (r == "false") {
    result.innerText = "No! this is not a Palindrome.";
  } else {
    result.innerText = "Please enter some text.";
  }
}

function checker() {
  let initialWord = getUserInput();
  let f = emptyChecker(initialWord);
  if (f == true) {
    resultOutput("empty");
  } else {
    initialWord = wordLower(initialWord);
    initialWord = wordCleaner(initialWord);
    const reWord = wordReverse(initialWord);
    const k = palindromeChecker(initialWord, reWord);
    if (k == true) {
      resultOutput("true");
    } else {
      resultOutput("false");
    }
  }
}

button.addEventListener("click", checker);
