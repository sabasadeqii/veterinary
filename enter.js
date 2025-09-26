const usernameInput = document.getElementById("username");
const errorMsg = document.getElementById("username-error");

usernameInput.addEventListener("input", function () {
  const regex = /^[a-zA-Z]*$/;

  if (!regex.test(this.value)) {
    this.value = this.value.replace(/[^a-zA-Z]/g, "");
    errorMsg.style.display = "block";
  } else {
    errorMsg.style.display = "none";
  }
});

document.getElementById("password").addEventListener("keyup", checkpass); //(etefagh, function)

function checkpass() {
  let pass = document.querySelector("#password").value; //mohtaviate password
  let l = 0; //huruf kuchik
  let u = 0; //huruf bozorg
  let d = 0; //adad
  let s = 0; //neshane ha

  for (let i = 0; i < pass.length; i++) {
    console.log(i, pass[i]);
    console.log(pass[i].charCodeAt());

    if (48 <= pass[i].charCodeAt() && pass[i].charCodeAt() <= 57) d++;
    else if (97 <= pass[i].charCodeAt() && pass[i].charCodeAt() <= 122) l++;
    else if (65 <= pass[i].charCodeAt() && pass[i].charCodeAt() <= 90) u++;
    else s++;
  }
  if (pass.length == 0) {
    document.getElementById("d-check").style.width = "0px";
    document.getElementById("d-check").style.backgroundColor = "white";
  } else {
    if (u >= 1 && d >= 1) {
      document.getElementById("d-check").style.width = "100%";
      document.getElementById("d-check").style.backgroundColor = "green";
    } else if (u >= 1 || d >= 1) {
      document.getElementById("d-check").style.width = "50%";
      document.getElementById("d-check").style.backgroundColor = "yellow";
    } else {
      document.getElementById("d-check").style.width = "20%";
      document.getElementById("d-check").style.backgroundColor = "red";
    }
  }
}
