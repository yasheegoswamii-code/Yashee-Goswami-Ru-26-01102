const first = document.querySelector("#first");
const second = document.querySelector("#second");
const result = document.querySelector("#result");

function calculate(operation) {
  const a = first.valueAsNumber;
  const b = second.valueAsNumber;

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return "Please enter both numbers.";
  }

  switch (operation) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Cannot divide by zero." : a / b;
  }
}

for (const button of document.querySelectorAll("button")) {
  button.addEventListener("click", function () {
    result.textContent = calculate(button.value);
  });
}
