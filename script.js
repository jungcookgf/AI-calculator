const display = document.getElementById("display");
let expression = "";

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const value = button.dataset.value;
  const action = button.dataset.action;

  if (action === "clear") {
    expression = "";
    display.value = "0";
    return;
  }

  if (action === "equals") {
    try {
      expression = String(Function(`"use strict"; return (${expression || 0})`)());
      display.value = expression;
    } catch {
      display.value = "Error";
      expression = "";
    }
    return;
  }

  expression += value;
  display.value = expression;
});
