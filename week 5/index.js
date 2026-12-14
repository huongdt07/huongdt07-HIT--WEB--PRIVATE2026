const usernameEle = document.getElementById("username");
const passwordEle = document.getElementById("password");
const emailEle = document.getElementById("email");
const btnEle = document.getElementById("btn");
/**
    1. Cú pháp regex \^......$\

    [a-z]: định nghĩa kiểu chữ thường a-z
    [A-Z]: định nghĩa kiểu chữ hoa từ A-Z
    [0-9]: định nghĩa kiểu số

    - Cú pháp: regex.test(value);
    Định nghĩa:
    - userName: tên đăng nhập bắt đầu là chữ cái từ
      a-z có tối đa 8 kí tự
      pass: mat khau bat dau bang chu hoa, co chu cai va chu so toi da la 8 ki tu
*/

btnEle.addEventListener("click", (e) => {
  e.preventDefault();
  console.log("Value: ", usernameEle.value);
  const usernameRegex = /^[a-z]{1,8}$/;
  const passwordRegex = /^[A-Z][a-z]{1,8}$/;
  const emailRegex = /^[a-zA-Z0-9.]+@gmail\.com$/;

  if (usernameRegex.test(usernameEle.value) === true) {
    console.log("Dung");
  } else {
    console.log("sai");
  }
  if (passwordRegex.test(passwordEle.value) === true) {
    console.log("Dung");
  } else {
    console.log("sai");
  }
  if (emailRegex.test(emailEle.value) === true) {
    console.log("Dung");
  } else {
    console.log("sai");
  }
  if (
    usernameRegex.test(usernameEle.value) &&
    passwordRegex.test(passwordEle.value) &&
    emailRegex.test(emailEle.value)
  ) {
    alert("Dang nhap thanh cong");
  } else {
    aler("Dang nhap that bai");
  }
});