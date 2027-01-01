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
