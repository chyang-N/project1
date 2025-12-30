const input = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add");
const list = document.querySelector("#list");

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.textContent = text;

  li.addEventListener("click", () => {
    li.remove();
  });

  list.appendChild(li);
  input.value = "";
});
