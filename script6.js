const display = document.getElementById("display");
function add(value) {
  display.value += value;
}
function calculate() {
  try {
    const parts = display.value.match(/\d+(?:\.\d+)?|[+*/-]/g);
    let result = Number(parts[0]);
    for (let i = 1; i < parts.length; i += 2) {
      const operator = parts[i];
      const number = Number(parts[i + 1]);
      if (operator === "+") result += number;
      if (operator === "-") result -= number;
      if (operator === "*") result *= number;
      if (operator === "/") {
        if (number === 0) throw Error("Cannot divide by zero");
        result /= number;
      }
    }
    display.value = result;
  } catch (error) {
    display.value = error.message;
  }
}
function clearDisplay() {
  display.value = "";
}
document.addEventListener("keydown", function(e) {
  if ("0123456789+-*/.".includes(e.key)) add(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Escape") clearDisplay();
});

