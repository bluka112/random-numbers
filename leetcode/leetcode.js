// /**
//  * @param {number} n
//  * @return {boolean}
//  */
// const n = 6;

// function isUgly(n) {
//   let isPrime;
//   let checker = true;
//   if (n > -14 && n < 14) {
//     return checker;
//   } else {
//     for (let i = 7; i <= math.abs(n); i++) {
//       for (let j = 1; j < i; j++) {
//         if (i % j != 0) {
//           return (checker = true);
//         } else checker;
//       }
//     }
//   }
// }
/**
//  * @param {number[]} height
//  * @return {number}
//  */

// var maxArea = function (height) {
//   let highest = 0;

//   for (let i = 0; i < height.length - 1; i++) {
//     for (let j = 1; j < height.length; j++) {
//       let undur = 0;
//       let urgun = j - i;
//       let ezelhuun = 0;
//       urgun = j - i;
//       if (height[i] > height[j]) {
//         undur = height[j];
//       } else {
//         undur = height[i];
//       }

//       ezelhuun = urgun * undur;
//       if (highest < ezelhuun) {
//         highest = ezelhuun;
//       }
//     }
//   }
//   return highest;
// };
// /**
//  * @param {number[]} height
//  * @return {number}
//  */
// const height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
// var maxArea = function (height) {
//   let i = 0;
//   let j = height.length - 1;
//   let max = 0;
//   while (i != j) {
//     const width = j - i;
//     if (height[i] < height[j]) {
//       if (max < width * height[i]) {
//         max = width * height[i];
//       }
//       i += 1;
//     } else {
//       if (max < width * height[j]) {
//         max = width * height[j];
//       }
//       j -= 1;
//     }
//   }
//   return max;
// };
// /**
//  * @param {string} s
//  * @return {number}
//  */
// var lengthOfLongestSubstring = function (s) {
//   let max = 0;
//   let i = 0;
//   const set = new Set();
//   if (s.length === 1) return 1;
//   while (s.length - (i + max + 1) >= 0) {
//     if (!set.has(s[i])) {
//       max = Math.max(set.size(), max);
//       set.add(s[i]);
//     } else {
//       i++;
//     }
//   }

//   return max;
// };
// for (let i = 0; i < s.length; i++) {
//   const set = new Set();
//   set.add(s[i]);
//   let length = 1;

// for (let j = i + 1; j < s.length; j++) {
//   if (!set.has(s[j])) {
//     length++;
//     set.add(s[j]);
//     max = Math.max(length, max);
//   } else {
//     max = Math.max(length, max);
//     break;
//   }
// }
// }
// /**
//  * Definition for singly-linked list.
//  * function ListNode(val, next) {
//  *     this.val = (val===undefined ? 0 : val)
//  *     this.next = (next===undefined ? null : next)
//  * }
//  */
// /**
//  * @param {ListNode} head
//  * @return {ListNode}
//  */
// function ListNode(val, next) {
//   this.val = val === undefined ? 0 : val;
//   this.next = next === undefined ? null : next;
// }
// const head = ListNode(1, ListNode(2, ListNode(3, ListNode(4, ListNode(5)))));

// var reverseList = function (head) {
//   let target = head;
//   let prev = null;

//   while (target != null) {
//     const next = target.next;
//     target.next = prev;
//     prev = target;
//     target = next;
//   }

//   return prev;
// };
// /**
//  * @param {number} n
//  * @param {number[][]} edges
//  * @param {number} source
//  * @param {number} destination
//  * @return {boolean}
//  */
// const n = 3;
// const edges = [
//   [0, 1],
//   [1, 2],
//   [2, 0],
// ];
// const source = 0;
// const destination = 2;

// var validPath = function (n, edges, source, destination) {
//   if (source === destination) return true;
//   const paths = [];
//   for (let i = 0; i < n; i++) {
//     paths.push([]);
//   }
//   for (const edge of edges) {
//     paths[edge[0]].push(edge[1]);
//     paths[edge[1]].push(edge[0]);
//   }
//   const queue = [source];
//   let went = [];
//   let number = 0;
//   while (queue.length > number) {
//     const first = queue[number];
//     number++;
//     went[first] = true;
//     for (const path of paths[first]) {
//       if (path == destination) return true;
//       if (went[path] == undefined) queue.push(path);
//     }
//   }
//   return false;
// };
// /**
//  * @param {number[][]} grid
//  * @return {number}
//  */
// const grid = [
//   [2, 1, 1],
//   [1, 1, 0],
//   [0, 1, 1],
// ];
// var orangesRotting = function (grid) {
//   debugger;
//   if (grid.length <= 1) return 0;
//   let minutes = 0;
//   const queue = [];
//   for (let row = 0; row < grid.length; row++) {
//     for (let col = 0; col < row.length; col++) {
//       console.log(row, col);
//       if (grid[row][col] == 2) queue.push([row, col]);
//     }
//   }
//   console.log(queue);
//   const dirs = [
//     [-1, 0],
//     [1, 0],
//     [0, -1],
//     [0, 1],
//   ];
//   while (queue.length > 0) {
//     const first = queue.shift();
//     for (const dir of dirs) {
//       const nextRow = first[0] + dir[0];
//       const nextCol = first[1] + dir[1];

//       if (
//         nextRow >= 0 &&
//         nextCol >= 0 &&
//         nextRow < rowCount &&
//         nextCol < colCount &&
//         grid[nextRow][nextCol] === 1
//       ) {
//         grid[nextRow][nextCol] = 2;
//         queue.push([nextRow, nextCol]);
//       }
//       minutes++;
//     }
//   }
//   console.log(grid);

//   return minutes;
// };
/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
const board = [
  ["X", "X", "X", "X"],
  ["X", "O", "O", "X"],
  ["X", "X", "O", "X"],
  ["X", "O", "X", "X"],
];
var solve = function (board) {
  const queue = [];
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < row.length; col++) {
      if ((board[row][col] = "O")) queue.push([row, col]);
    }
  }

  while (queue.length > 0) {
    const all = queue.shift();
    for (const dir of dirs) {
      const nextRow = all[0] + dir[0];
      const nextCol = all[1] + dir[1];

      if (
        nextRow > 0 &&
        nextCol > 0 &&
        nextRow < rowCount &&
        nextCol < colCount &&
        board[nextRow][nextCol] === "O"
      ) {
        board[nextRow][nextCol] = "X";
        queue.push([nextRow, nextCol]);
      }
    }
  }
  return all;
};
