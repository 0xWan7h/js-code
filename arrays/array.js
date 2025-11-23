let arr = [10, 20, 30, 40, 50];

arr.pop(); // returns 50
arr.shift(); // returns 10

console.log(arr); // output = [20, 30, 40]

let animals = ["dog", "cat", "lion", "tiger"];

animals.splice(1, 2, "elephant");

console.log(animals); // output = ["dog", "elephant", "tiger"]

console.log(arr.some((value) => value > 0));

let nestedArr = [1, [3, 4], [3, [7, 8]]];

console.log(nestedArr.flat(2));

let a = [1, 3];
let b = [2, 4];
let c = [0, 5];

console.log(a.concat(b, c));

let copyEle = [1, 2, 3, 4, 5];

console.log(copyEle.copyWithin(0, 3));

let getBigArr = [1, 8, 12, 14, 3, 2, 25];

function replaceByBig(elements) {
  let interalEle = elements;

  for (let i = 0; i < elements.length; i++) {
    if (interalEle[i] > 10) {
      interalEle = interalEle.toSpliced(i, 1, "Big");
    }
  }
  return interalEle;
}

console.log(replaceByBig(getBigArr));
