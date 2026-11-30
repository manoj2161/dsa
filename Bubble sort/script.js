// // const bubbleSort = (arr) => {
// //   let swapped;
// //   do {
// //     swapped = false;
// //     for (let i = 0; i < arr.length - 1; i++) {
// //       if (arr[i] > arr[i + 1]) {
// //         let temp = arr[i];
// //         arr[i] = arr[i + 1];
// //         arr[i + 1] = temp;
// //         swapped = true;
// //       }
// //     }
// //   } while (swapped);
// // };

// const bubbleSort = (arr) => {
//   let swapped;
//   do {
//     swapped = false;
//     for (let i = 0; i < arr.length - 1; i++) {
//       if (arr[i] > arr[i + 1]) {
//         let temp = arr[i];
//         arr[i] = arr[i + 1];
//         arr[i + 1] = temp;
//         swapped = true;
//       }
//     }
//   } while (swapped);
// };

// const arr = [8, 20, -2, 4, -6];
// bubbleSort(arr);

// console.log(arr);

const arr = [1, 2, 3, 4, 5, 6, 7];
// console.log(Math.floor(arr.length / 2));
for (let i = 0; i < Math.floor(arr.length / 2); i++) {
  [arr[i], arr[arr.length - 1 - i]] = [arr[arr.length - 1 - i], arr[i]];
}

console.log(arr);
