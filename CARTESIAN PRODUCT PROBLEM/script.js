// function cartesian(a, b) {
//   let newArr = [];
//   for (let i = 0; i < a.length; i++) {
//     for (let j = 0; j < b.length; j++) {
//       newArr.push([a[i], b[j]]);
//     }
//   }
//   console.log(newArr);
// }
// cartesian([1, 2], [3, 4, 5]);
var deleteDuplicates = function (head) {
  let newArr = [];
  for (let i = 0; i < head.length; i++) {
    if (!newArr.includes(head[i])) {
      newArr.push(head[i]);
    }
  }
  console.log(newArr);
};

deleteDuplicates([1, 1, 2, 3, 3]);
