let num = Math.floor(Math.random() * 20);
console.log(num)

function guessNumber() {
  let userNum = 0;
  while (userNum !== num) {
    userNum = Number(prompt("take a guess between 0 to 10"));
    if (userNum > num) {
      alert("Too High!");
    }
    else if (userNum < num){
    alert("Too low!");
    }
    else {
      alert("You got it! 🥳");
    }
  }
}

guessNumber();
