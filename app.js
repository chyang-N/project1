const btn = document.querySelector("#btn");
const text = document.querySelector("#text");

btn.addEventListener("click", () => {
  text.textContent = "你剛剛點了按鈕！";
});
