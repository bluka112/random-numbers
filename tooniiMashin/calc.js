let mainScreen = document.querySelector(".main-screen");
let topScreen;
let result = 0;
let preNum;
let temdeg;
let actionLast = false;
function num(value) {
  console.log(value);
  if (actionLast) {
    mainScreen.innerHTML = Number(value);
  } else {
    mainScreen.innerHTML = Number(mainScreen.innerHTML + value);
  }
  actionLast = false;
}
function uildel(temdegt) {
  if (preNum && temdeg && !actionLast) {
    switch (temdeg) {
      case "+":
        result = preNum + Number(mainScreen.innerHTML);
        break;
      case "*":
        result = preNum * Number(mainScreen.innerHTML);
        break;
      case "-":
        result = preNum - Number(mainScreen.innerHTML);
        break;
      case "/":
        result = preNum / Number(mainScreen.innerHTML);
        break;
    }
    mainScreen.innerHTML = result;
  }
  console.log(temdegt);
  temdeg = temdegt;
  preNum = Number(mainScreen.innerHTML);
  actionLast = true;
}
