const inputText = document.getElementById("input");
const resultText = document.getElementById("result");

let tokens = [];
const isOperator = (t) => ["+", "-", "×", "÷"].includes(t);

function addInput(key) {
  let last = tokens.at(-1);
  const newNumber = !last || isOperator(last);

  if (isOperator(key)) {
    if (!last) return;
    if (isOperator(last)) tokens.pop();
    tokens.push(key);
  } else if (key === ".") {
    if (newNumber) tokens.push("0.");
    else if (!last.includes(".")) tokens[tokens.length - 1] += ".";
  } else {
    if (newNumber) tokens.push(key);
    else tokens[tokens.length - 1] += key;
  }
}

function calculate() {
  const terms = [Number(tokens[0])];

  for (let i = 1; i + 1 < tokens.length; i += 2) {
    const op = tokens[i];
    const n = Number(tokens[i + 1]);

    if (op === "+") terms.push(n);
    else if (op === "-") terms.push(-n);
    else if (op === "×") terms.push(terms.pop() * n);
    else terms.push(terms.pop() / n);
  }

  return terms.reduce((a, b) => a + b, 0);
}

function equals() {
  if (!tokens.length) return;
  const result = calculate();
  if (Number.isFinite(result)) tokens = [String(result)];
}

function render() {
  inputText.textContent = tokens.join(" ");
  const ready = tokens.length >= 3;

  if (!ready) {
    result.textContent = "";
  } else {
    const result = calculate();
    resultText.textContent = Number.isFinite(result) ? result : "Error";
  }
}

function press(key) {
  if (key === "=") equals();
  else addInput(key);
  render();
}

document.getElementById("buttons").addEventListener("click", (event) => {
  const button = event.target;
  if (button) press(button.dataset.key);
});
