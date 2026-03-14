// let one = "";
// const size = 10;
// for (let i = 0; i < size; i++) {
//   for (let j = 0; j < size; j++) {
//     if (i == 0 || j == 0 || j == size - 1 || i == size - 1) {
//       one += "* ";
//     } else {
//       one += "  ";
//     }
//   }
//   one += "\n";
// }
// console.log(one);
// 0,0
// 1,0 1,1
// 2,0 2,1 2,2
// 3,0 3,1 3,2 3,3
// const size = 10;
// let tra = "";
// for (let i = 0; i < size; i++) {
//   for (let j = 0; j <= i; j++) {
//     if (i == size - 1 || j == 0 || i == j) {
//       tra += "* ";
//     } else {
//       tra += "  ";
//     }
//   }
//   tra += "\n";
// }
// console.log(tra);
// const size = 10;
// let tra = "";
// for (let i = 0; i < size; i++) {
//   for (let k = 0; k < size - i; k++) {
//     tra += " ";
//   }
//   for (let j = 0; j <= i; j++) {
//     tra += "* ";
//   }
//   tra += "\n";
// }
// console.log(tra);

//     0,0
//   1,0 1,1
// 2,0 2,1 2,2
//  *
// * *
//* * *
// let size = 10;
// const fibannoci = [];
// for (let i = 0; i < size; i++) {
//   if (i === 0 || i === 1) {
//     fibannoci[i] = i;
//   } else {
//     fibannoci[i] = fibannoci[i - 1] + fibannoci[i - 2];
//   }
// }

// console.log(fibannoci);
// const revFib = [];
// for (let i = 0; i < size; i++) {
//   revFib[i] = fibannoci[size - 1 - i];
// }
// console.log(revFib);
// EXPECTED OUTPUT
// const sorted = [-100, 0, 10, 41, 320, 31231];
// const numbers = [10, 320, -100, 31231, 41, 0];
// const sorted = [];
// let num = numbers[0];
// for (let i = 1; i < numbers.length; i++) {
//   if (num < numbers[i]) {

//   }
// }
// console.log(num)
// const numbers = [10, 320, -100, 31231, 41, 0];
// function onlyOdd(arr) {
//   const odd = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 != 0) {
//       odd.push(arr[i]);
//     }
//   }
//   return odd;
// }
// console.log(onlyOdd(numbers));

// const n = numbers.filter(function (item) {
//   return item < 0;
// });
// console.log(n);
// function twoTimes(arr) {
//   const A = [];
//   for (let i = 0; i < arr.length; i++) {
//     A.push(arr[i] * 2);
//   }
//   return A;
// }
// console.log(twoTimes(numbers));

// const numbers = [10, 320, -100, 31231, 41, 0];
// const n = numbers.map(function (item, index) {
//   if (index % 2 != 0) {
//     return item * 2;
//   } else {
//     return item;
//   }
// });
// console.log(n);
// const grid = [
//   [0, 1, 0, 0],
//   [1, 1, 1, 0],
//   [0, 1, 0, 0],
//   [1, 1, 0, 0],
// ];
// /**
//  * @param {number[][]} grid
//  * @return {number}
//  */
// var islandPerimeter = function (grid) {
//   var p = 0;
//   for (let row = 0; row < grid.length; row++) {
//     for (let col = 0; col < grid[row].length; col++) {
//       const tile = grid[row][col];
//       if (tile === 1) {
//         if (row === 0 || grid[row - 1][col] === 0) {
//           p += 1;
//         }
//         if (col === grid[row].length - 1 || grid[row][col + 1] === 0) {
//           p += 1;
//         }
//         if (row === grid.length - 1 || grid[row + 1][col] === 0) {
//           p += 1;
//         }
//         if (col === 0 || grid[row][col - 1] === 0) {
//           p += 1;
//         }
//       }
//     }
//   }
//   return p;
// // };
// const numRows = 4;
// /**
//  * @param {number} numRows
//  * @return {number[][]}
//  */

// var generate = function (numRows) {
//   result = [];
//   for (let row = 0; row < numRows; row++) {
//     for (let col = 0; col <= row; col++) {
//       if (col === 0) {
//         result[row] = [1];
//       } else if (col === row) {
//         result[row][col] = 1;
//       } else {
//         result[row][col] = result[row - 1][col - 1] + result[row - 1][col];
//       }
//     }
//   }
//   return result;
// };
// console.log(generate(numRows));

// function randomNum(min, max) {
//   return Math.round(Math.random() * (max - min) + min);
// }

const gridEl = document.querySelector(".grid");
let rowCount = 2;

function getRandomNumber(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}
var counter = 0;
function draw() {
  gridEl.innerHTML = "";
  let tileCount = rowCount ** 2;
  const oddItem = getRandomNumber(0, tileCount - 1);

  const r = getRandomNumber(50, 255);
  const g = getRandomNumber(50, 255);
  const b = getRandomNumber(50, 255);
  gridEl.style.width = `${rowCount * 100 + (rowCount - 1) * 10}px`;

  let diff = counter > 5 ? 20 : 50 - 5 * counter;
  for (let i = 0; i < tileCount; i++) {
    const newTileEl = document.createElement("div");
    newTileEl.className = "tile";
    // newTileEl.style.backgroundColor = "rgb(" + r + ", " + g + ", " + b + ")";

    if (i === oddItem) {
      newTileEl.style.backgroundColor = `rgb(${r - diff},${g - diff},${b - diff})`;
      newTileEl.addEventListener("click", draw);

      counter += 1;
      if (rowCount != 5) {
        rowCount += 1;
      }

      const pointCounter = document.querySelector(".counter");
      pointCounter.innerHTML = counter;
    } else {
      newTileEl.style.backgroundColor = `rgb(${r},${g},${b})`;
    }

    gridEl.appendChild(newTileEl);
  }
}

draw();
