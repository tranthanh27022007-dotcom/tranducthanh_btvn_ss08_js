const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 !== 0){
        continue;
    }
    console.log(numbers[i]);
}

// forEach()
// forEach khác for ở chỗ: Không cần biết trước số lần lặp
// Không thể sử dụng được các từ khóa như là continue, break, return
const foreachNumbers = numbers.forEach((value, index, array) => {
    if (numbers[i] % 2 !== 0){
    }
    console.log(value, index, array);
});
console.log("foreachNumbes", fomatNumbers);
// Bài toán: lọc ra các phần tử chẵn và trả về 1 mảng mới có các phần tử chẵn đó

let newNumbers = [];
for (let i = 0; i < numbers.length; i++) {
   if (numbers[i] % 2 === 0) {
    newNumbers.push(newNumbers[i]);
   }
}
console.log("newNumber: ", newNumbers);

// filter(): Sử dụng để duyệt qua các phần tử của mảng
// trả về 1 mảng mới có các phần tử thỏa mãn điều kiện 
//    const resultFiltered = numbers.filter((element) => {
//    element % 2 === 0
//    });
const resultFiltered = numbers.filter((element) => element % 2 === 0);
console.log("resultFiltered", resultFiltered);

// Bài toán: Tìm kiếm trong mảng xem có phần tử nào  = 5 ? 
// Nếu có sẽ trả về phần tử đầu tiên tìm thấy

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 5) {
        console.log(numbers[i], i);
        break;
    }
}

// find(): Duyệt qua các phần tử của mảng, trả về phần tử đầu tiên được tìm thấy nếu ko có hoặc ko tìm thấy sẽ trả về giá trị NULL
const resultFind = numbers.find((element) => element === 5);
console.log("resultFind: ", resultFind);

// Tiến hành tạo 1 mảng mới từ mảng numbers, có các giá trị được 
// format sau: ["Vị trí 1", "Vị trí 2", ...]

let fomatNumbers = [];
for (let i = 0; i < fomatNumbers.length; i++) {
    fomatNumbers.push(`Vị trí ${numbers[i]}`);
}
console.log("formatNumbers: ", fomatNumbers);

//map(): Sử dụng để duyệt qua các phần tử của mảng 
// trả về 1 mảng mới có số lượng phần tử Bằng vs số lượng phần tử của mảng
// cũ (Nhưng đã được định dạng)

const mapNumbers = numbers.map((element) => `Vi trí ${element}`);

console.log("mapNumber: ", mapNumbers);

const scores = [8, 9, 6, 10, 5];

// Bài toán: Kiểm tra lớp CNTT7 có học tốt ko ? Điều kiện:
// Tất cả các điểm của sinh viên cần phải >= 5

const checkResult = () => {
let flag = true;
for (let i = 0; i< scores.length; i++){
    if (scores[i] < 5) {
        flag = false;
    }
  }
  return flag;
};

console.log(checkResult);

// every(): Duyệt qua các phần tử của mảng, trả về true nếu tất cả 
// điều kiện đều thỏa mãn, trả về false nếu 1 đk bị sai

// some(): Duyệt qua các phần tử của mảng, trả về true nếu chỉ một điều kiện
// thỏa mãn, trả về false khi tất cả điều kiện bị sai
const result = scores.every(() => scores >= 5);

console.log("result: ", result);

//Bài toán: Tính tổng các phần tử trong mảng numbers
let total = 0;
for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}

//Khi i = 0 => total = 0 + 1 = 1
//Khi i = 1 => total = 1 + 2 = 3
//Khi i = 2 => total = 3 + 3 = 6

// reduce(): Duyệt qua các phần tử của mảng, trả về 1 giá trị duy nhất
const resultTotal = numbers.reduce((previousValue, currentValue) => {
   return previousValue + currentValue;
}, 1);
console.log("resultTotal: ", resultTotal);
