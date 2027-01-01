const inputText = document.getElementById("input");
const resultText = document.getElementById("result");

const tokens = [];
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

function render() {
  inputText.textContent = tokens.join(" ");
}

function press(key) {
  addInput(key);
  render();
}

document.getElementById("buttons").addEventListener("click", (event) => {
  const button = event.target;
  if (button) press(button.dataset.key);
});
