

// var(bien toan cuc- truy cap bat ki), 
// let (bien cu bo- truy cap trong pham vi, sua duoc),
// const

/* 
    1.number(kieu so)
        vd: let a =5 => js no se hieu la kieu so trong do bien a co gia tri = 5 
    2.string(kieu ki tu)
        vd: let name = "Bao"
    3.Mang
        vd: let numbers =[1,2,3,4,5]
    4.boolean
        true - false
    5.object
    
*/
/*
    {
        let a = 5;
        console.log(a);
        let numbers = [1,2,3,4,5]
        console.log(numbers);
        let name = "Huong";
        console.log(name);

        let isMarried = false;
    }
*/

/*
const products ={
    name: "ip"
    price: 20000
    branch: "apple"
}
console.log(products);
*/

/*
    Tao ra 1 mang co cac doi tuong la sinh vien hoc lop web bao 
    gom cac truong du lieu la: name, age, class
*/
//goi y
const listUser = [
    {
        name: "Huong",
        age: 19,
        class: "httt01",
    },
    {
        name: "Mai",
        age: 19,
        class: "htt02",
    },
    {
        name: "Linh",
        age: 19,
        class: "htt02",
    }
]
console.log(listUser);

console.log("bai1");
const number = 0;
if(number%2 === 0){
    console.log("chan");
}
else{
    console.log("le");
}
    
console.log("bai2");
for(let i = 0; i <= 10; i++){
    if(i > 10){
        console.log("Du lieu khong hop le!");
    }
}
console.log("bai3");
let tong =0;
for(let i =0; i<n; i++){
    tong += i;
}console.log(`tong so nguyen tu 1 den ${n} la  ${tong} `);

console.log("bai4");
const bns = 5;
for(let i = 1; i <= 10; i++){
    console.log(bns + "x" + i + "=" + bns*i);
}

console.log("bai5");
for(let i =1; i<=20; i++){
    if(i%3===0){
        continue;
    }
    if(i===16){
        break;hh
    }
}