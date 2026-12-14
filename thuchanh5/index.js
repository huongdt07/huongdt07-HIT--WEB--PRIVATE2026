const passwordEle = document.getElementById("password");
const btnEle = document.getElementById("btn");

console.log({passwordEle});

btnEle.addEventListener("click",(e) =>{
    e.preventDefault();

    console.log("value: ",passwordEle.value);
    const passwordRegex=/^[A-Z][0-9]{1,8}$/;

    if(passwordRegex.test(passwordEle.value)==true){
        console.log("dung");
    }else{
        console.log("sai");
    }
});