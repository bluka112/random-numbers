// for (let i = 1; i <= 50; i++) {
//   console.log(i);
// }
// for (let i = 2; i <= 100; i++) {
//   console.log(i);
// }
// for (let i = 99; i >= 1; i--) {
//   console.log(i);
// }
// let fibo = [0, 1];
// for(let i= 0; i<10; i++){

// }
// const fibannoci = [];
// for (let i = 0; i < 10; i++) {
//   if (i === 0 || i === 1) {
//     fibannoci[i] = i;
//   } else {
//     fibannoci[i] = fibannoci[i - 1] + fibannoci[i - 2];
//   }
// }

// console.log(fibannoci);
// for (let i = 0; i < 10; i++) {}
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

// let gurvaljin = "";
// let first = 1;
// let hemjee = 10;
// for (let i = 0; i < hemjee; i++) {
//   for (let j = 0; j < i; j++) {
//     if (i == 0) {
//       gurvaljin += first;
//     } else {
//       fisrt += 1;
//     }
//   }
//   gurvaljin += "\n";
// }
// console.log(gurvaljin);

// let arr = [4, 6, 10];
// let sum = 0;
// for (let i = 0; i < arr.length; i++) {
//   sum = sum + arr[i];
// }
// console.log(sum);

// let arrO = [1, 2, 3, 4, 6];
// let evenNumberCounter = 0;
// for (let i = 0; i < arrO.length; i++) {
//   if (arrO[i] % 2 == 0) {
//     evenNumberCounter += 1;
//   }
// }
// console.log(evenNumberCounter);

// let arrT = [7, 3, 9, 2, 5];
// let max = arrT[0];
// for (let i = 1; i < arrT.length; i++) {
//   if (max < arrT[i]) {
//     max = arrT[i];
//   }
// }
// console.log(max);

// let arrTh = [8, 4, 6, 1, 9];
// let min = arrTh[0];
// for (let i = 1; i < arrTh.length; i++) {
//   if (min > arrTh[i]) {
//     min = arrTh[i];
//   }
// }
// console.log(min);

// let arrF = [3, -1, 0, 7, -5];
// let pos = 0;
// let neg = 0;
// let zero = 0;
// for (let i = 0; i < arrF.length; i++) {
//   if (arrF[i] > 0) {
//     pos += 1;
//   } else if (arrF[(i = 0)]) {
//     zero += 1;
//   } else {
//     neg += 1;
//   }
// }
// console.log(
//   "positive = " + pos + "\n" + "negative = " + neg + "\n" + "zero = " + zero,
// );

// let arrFi = [1, 2, 3, 4];

// for (let i = arrFi.length - 1; i >= 0; i++) {
//   console.log(arrFi[i]);
// }

// let arrS = [2, 4, 6];
// for (let i = 0; i < arrS.length; i++) {
//   console.log(arrS[i] * 2);
// }

// let arrSev = [3, -2, 5, -1];
// let arrSevSec;
// for (let i = 0; i < arrSev.length; i++) {
//   if (arrSev[i] < 0) {
//     arrSev[i] = 0;
//     arrSevSec[i] = 0;
//   } else {
//     arrSevSec[i] = arrSev[i];
//   }
// }
// console.log(arrSevSec);

// let arrE = [4, 6, 8, 7];
// let value = 7;
// for (let i = 0; i < arrE; i++) {
//   if (arrE[i] == value) {
//     console.log("found");
//   } else {
//     console.log("no value");
//   }
// }

// let arrN = [1, 2, 2, 3, 1];
// let arrNoDup =[]
// for(let i=0; i<arrN.length;i++){
//     for(let j=0; j<arrN.length; j++){
//         if (arrN[j]!= arrNoDup[]){

//         }
//     }
// }
// function sum(n) {
//   let result = 0;
//   for (let i = 0; i < n; i++) {
//     result = result + i;
//   }
//   return result;
// }
// console.log(sum(7));

// function prime(num) {
//   for (let i = 2; i < num; i++) {
//     if (num % i == 0) {
//       return false;
//     }
//   }
//   return true;
// }

// function findDig(numOne) {
//   let dig = 1;
//   for (let i = 10; i <= numOne; i = i * 10) {
//     dig += 1;
//   }
//   return dig;
// }
const height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
/**
 * @param {number[]} height
 * @return {number}
 */

var maxArea = function (height) {
  let highest = 0;

  for (let i = 0; i < height.length - 1; i++) {
    for (let j = 1; j < height.length; j++) {
      let undur = 0;
      let urgun = j - i;
      let ezelhuun = 0;
      urgun = j - i;
      if (height[i] > height[j]) {
        undur = height[j];
      } else {
        undur = height[i];
      }

      ezelhuun = urgun * undur;
      if (highest < ezelhuun) {
        highest = ezelhuun;
      }
    }
  }
  return highest;
};
console.log(maxArea(height));
