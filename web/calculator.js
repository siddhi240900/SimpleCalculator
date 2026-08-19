"use strict";

const display = document.querySelector("#display");
const expression = document.querySelector("#expression");
const historyList = document.querySelector("#history-list");
const historyCount = document.querySelector("#history-count");
const operatorButtons = [...document.querySelectorAll("[data-operator]")];
const MAX_DIGITS = 15;

let current = "0";
let accumulator = null;
let operator = null;
let waitingForOperand = false;
let error = false;

function format(value) {
  if (!Number.isFinite(value)) return null;
  return String(Number(value.toPrecision(12)));
}
function currentValue() { return Number(current); }
function render() {
  display.textContent = current;
  expression.textContent = operator && accumulator !== null ? `${format(accumulator)} ${operator}` : "Ready";
  operatorButtons.forEach(button => button.classList.toggle("is-active", button.dataset.operator === operator));
}
function setError(message) {
  current = message; accumulator = null; operator = null; waitingForOperand = true; error = true; render();
}
function inputDigit(digit) {
  if (error || waitingForOperand) { current = digit; waitingForOperand = false; error = false; }
  else if (current.replace("-", "").replace(".", "").length < MAX_DIGITS) current = current === "0" ? digit : current + digit;
  render();
}
function inputDecimal() {
  if (error || waitingForOperand) { current = "0."; waitingForOperand = false; error = false; }
  else if (!current.includes(".")) current += ".";
  render();
}
function calculate(left, right, operation) {
  if (operation === "+") return left + right;
  if (operation === "-") return left - right;
  if (operation === "*") return left * right;
  if (operation === "/") return right === 0 ? null : left / right;
  return right;
}
function chooseOperator(nextOperator) {
  if (error) return;
  const entered = currentValue();
  if (operator && !waitingForOperand) {
    const result = calculate(accumulator, entered, operator);
    if (result === null || !Number.isFinite(result)) { setError(result === null ? "Cannot divide by zero" : "Result too large"); return; }
    accumulator = result; current = format(result);
  } else if (accumulator === null) accumulator = entered;
  operator = nextOperator; waitingForOperand = true; render();
}
function evaluate() {
  if (error || !operator || waitingForOperand) return;
  const right = currentValue();
  const result = calculate(accumulator, right, operator);
  if (result === null || !Number.isFinite(result)) { setError(result === null ? "Cannot divide by zero" : "Result too large"); return; }
  const output = format(result);
  addHistory(`${format(accumulator)} ${operator} ${format(right)} = ${output}`);
  current = output; accumulator = null; operator = null; waitingForOperand = true; render();
}
function clearAll() { current = "0"; accumulator = null; operator = null; waitingForOperand = false; error = false; render(); }
function deleteLast() { if (error || waitingForOperand) return; current = current.length <= 1 || (current.length === 2 && current.startsWith("-")) ? "0" : current.slice(0, -1); render(); }
function toggleSign() { if (!error && current !== "0") { current = current.startsWith("-") ? current.slice(1) : `-${current}`; render(); } }
function percent() { if (!error) { current = format(currentValue() / 100); waitingForOperand = false; render(); } }
function addHistory(text) { const item = document.createElement("li"); item.textContent = text; historyList.prepend(item); updateHistoryCount(); }
function updateHistoryCount() { const count = historyList.children.length; historyCount.textContent = `${count} calculation${count === 1 ? "" : "s"}`; }

document.querySelector(".keypad").addEventListener("click", event => {
  const button = event.target.closest("button"); if (!button) return;
  if (button.dataset.digit) inputDigit(button.dataset.digit);
  else if (button.dataset.operator) chooseOperator(button.dataset.operator);
  else if (button.dataset.action === "decimal") inputDecimal();
  else if (button.dataset.action === "equals") evaluate();
  else if (button.dataset.action === "clear") clearAll();
  else if (button.dataset.action === "delete") deleteLast();
  else if (button.dataset.action === "sign") toggleSign();
  else if (button.dataset.action === "percent") percent();
});
document.querySelector("#clear-history").addEventListener("click", () => { historyList.replaceChildren(); updateHistoryCount(); });
document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (/^[0-9]$/.test(event.key)) inputDigit(event.key);
  else if (event.key === ".") inputDecimal();
  else if (["+", "-", "*", "/"].includes(event.key)) chooseOperator(event.key);
  else if (event.key === "%") percent();
  else if (event.key === "Enter" || event.key === "=") evaluate();
  else if (event.key === "Backspace") { event.preventDefault(); deleteLast(); }
  else if (event.key === "Escape" || event.key === "Delete") clearAll();
});
render();
