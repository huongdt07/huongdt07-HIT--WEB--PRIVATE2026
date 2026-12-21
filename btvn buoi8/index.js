const users = [
    {
        id: 1,
        name: "Nguyễn Minh Anh",
        age: 22,
        points: 120,
        referralCode: "VIP2026",
        isActive: true,
    },
    {
        id: 2,
        name: "Trần Hoàng Nam",
        age: "25",
        points: 0,
        referralCode: "",
        isActive: false,
    },
    {
        id: 3,
        name: "Lê Thu Hà",
        age: 19,
        points: 85,
        referralCode: null,
        isActive: true,
    },
    {
        id: 4,
        name: "Phạm Gia Huy",
        age: 28,
        points: 200,
        referralCode: "0",
        isActive: false,
    },
    {
        id: 5,
        name: "Đỗ Phương Linh",
        age: 24,
        points: -15,
        referralCode: undefined,
        isActive: true,
    },
];
console.log(users);
console.log("bai1");
for(let user of users){
    console.log(`Tên: ${user.name} - Điểm thưởng: ${user.points}`);
}
for(let user of users ){
    if(user.isActive === true){
        console.log(`Ten: ${user.name}`);
    }
}
for(let user of users){
    if(user.referralCode){
        console.log(`Ten: ${user.name} - Ma gioi thieu: ${user.referralCode}`);
    }
}
console.log("bai2");
//a
for(let user of users){
    if(user.points < 0){
        console.log(`Ten: ${user.name} - Diem thuong: ${user.referralCode}`);
    }
}
//b
for(let user of users){
    if(user.points === 0){
        console.log(`Ten: ${user.name} - Diem thuong: ${user.referralCode}`);
    }
}
//c
for(let user of users){
    if(typeof input === "number"){
        console.log("age đang la kiểu number");
    }else{
        console.log("age không là kiểu number ");
    }
}
console.log("bai3");
//a
let tong = 0;
for(let user of users){
    if(user.points > 0) {
        tong += user.points;
    }
}console.log(`Tong diem thuong hop le: ${tong}`);
//b
for (let user of users) {
    let diem = Number(user.points);
    tong += diem * 1000;
}

console.log(`Tổng tiền quy đổi: ${tong} VNĐ`);
//c
let demDuong = 0;
let demKhongDuong = 0;

for (let user of users) {
    if (user.points > 0) {
        demDuong++;
    } else {
        demKhongDuong++;
    }
}
console.log(`Số người có điểm dương: ${demDuong}`);
console.log(`Số người không có điểm dương: ${demKhongDuong}`);

console.log("bai 4a");
for (let user of users) {
    if (user.points <= 0) {
        continue;
    }console.log(`Ten: ${user.name}`);  
}
console.log("Bai 4b");
for (let user of users) {
    if (user.id === 3) {
        break;
    }

    console.log(`Ten: ${user.name}`);
}

