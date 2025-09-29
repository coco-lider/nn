function countVowels(str) {
  const vowels = "aeiouAEIOU";
  return [...str].filter(ch => vowels.includes(ch)).length;
}
console.log(countVowels("Hello World"));



function longestCommonPrefix(arr) {
  if (!arr.length) return "";
  let prefix = arr[0];
  for (let i = 1; i < arr.length; i++) {
    while (arr[i].indexOf(prefix) !== 0) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return "";
    }
  }
  return prefix;
}
console.log(longestCommonPrefix(["flower", "flow", "flight"]));


function minPairSum(arr) {
  let min = Math.min(...arr);
  let max = Math.max(...arr);
  return [min, max];
}
console.log(minPairSum([1, 60, -10, 70, -80, 85]));


function sumDigitsInString(str) {
  return [...str]
    .filter(ch => /\d/.test(ch))
    .reduce((sum, d) => sum + Number(d), 0);
}
console.log(sumDigitsInString("a1b2c3"));


function allPalindromeSubstrings(str) {
  let result = [];
  for (let i = 0; i < str.length; i++) {
    for (let j = i + 1; j <= str.length; j++) {
      let sub = str.slice(i, j);
      if (sub === sub.split("").reverse().join("")) {
        result.push(sub);
      }
    }
  }
  return result;
}
console.log(allPalindromeSubstrings("ababa")); 


function findPairs(arr, k) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === k) {
        result.push([arr[i], arr[j]]);
      }
    }
  }
  return result;
}
console.log(findPairs([1, 2, 3, 4, 5], 5));


function findPalindromes(start, end) {
  let result = [];
  for (let i = start; i <= end; i++) {
    let s = i.toString();
    if (s === s.split("").reverse().join("")) result.push(i);
  }
  return result;
}
console.log(findPalindromes(100, 150)); 


function closestFibonacci(num) {
  let fib = [0, 1];
  while (fib[fib.length - 1] < num) {
    fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
  }
  return [fib[fib.length - 2], fib[fib.length - 1]];
}
console.log(closestFibonacci(10));


function minMaxDifference(arr) {
  return Math.max(...arr) - Math.min(...arr);
}
console.log(minMaxDifference([3, 1, 4, 1, 5, 9]));


function spiralOrder(matrix) {
  let result = [];
  while (matrix.length) {
    result.push(...matrix.shift());
    for (let row of matrix) {
      if (row.length) result.push(row.pop());
    }
    if (matrix.length) result.push(...(matrix.pop().reverse()));
    for (let i = matrix.length - 1; i >= 0; i--) {
      if (matrix[i].length) result.push(matrix[i].shift());
    }
  }
  return result;
}
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log(spiralOrder(matrix)); 