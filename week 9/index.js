/*
Cách 1:
     Cú pháp function tenHam(){
         logic
     }
         Arrow function
         Cú pháp:
         const/let/var + tên hàm = (biến 1, biến2,...)=>{
            logic
        }
        function sum(){
            return 5;
        }
        sum();
*/
//Khai bao 1 ham greeting console.log("hello");
//dung arrow function
const greeting = () => {
    console.log(a);
};
//tham so mac dinh
function chaoHoi(ten = "ban") {
    return `Xin chào, ${ten}!`;
}

console.log(chaoHoi("Hello"));
/*
    1.scope
*/
//Global scope: dung o ngoai hay trong ham deu duoc
const name = "Bao";

console.log(name);

const gretting = (name) => {
    console.log(`Hello ${name}`);
};

// Function scope: chi dung udoc trong ham
function disPlay() {
    const sum = 5;
    console.log(sum);
}

console.log(sum); // dung o ngoai bao loi not defined
disPlay();