const date = new Date();
console.log("Date: ",{date});
console.log("Years: ",date.getFullYear());
console.log("Months: ",date.getMonth());
console.log("Days: ",date.getDate());

//OBJECT
const student = {
  name: "An",
  age: 20,
  isActive: true,
};

// {
  for (const key in student) {
    if (!Object.hasOwn(student, key)) continue;
    const element = student[key];
    console.log(element);
  }
// }
console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));

/*ARRAY
    - thay đổi mảng gốc: thêm, xóa, sắp xếp
    - không thay đổi mảng gốc: map, filter, reduce
*/
let numbers = [1, 2, 3, 4, 5];
let newNumbers = [...numbers]; //sao chép mảng

numbers.push(6); //thêm phần tử vào cuối mảng
console.log(numbers);

numbers.pop(); //xóa phần tử cuối mảng
console.log(numbers);

numbers.unshift(0); //thêm phần tử vào đầu mảng
console.log(numbers);

numbers.shift(); //xóa phần tử đầu mảng
console.log(numbers);

/*ARRAY NÂNG CAO
    callBack: hàm được truyền vào hàm khác
    forEach: duyệt mảng
    Map: tạo ra mảng mới từ mảng cũ
    filter: lọc ra mảng mới từ mảng cũ
*/
numbers.forEach((item, array, index) => {
    console.log(item/**2*/);
    console.log(array);
    console.log(index);
});
//map
const newNumbers = numbers.map((item) => item);
