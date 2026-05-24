// SS18_BT04_Nguyễn Bình Lam Nghi

let textArea = document.querySelector(`.textArea`);
let letter = document.querySelectorAll(`.letter`);

letter.forEach((btn) => {
  btn.onclick = function() {
    if (btn.getAttribute(`id`) === "del") {
      textArea.value = textArea.value.slice(0, -1);
    } else {
      let char = btn.innerText;
            textArea.value += char;
    }
  }
});