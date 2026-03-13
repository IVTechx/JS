import { increment, reset } from "./counter.js";
const btn_inc = document.querySelector(".btn-increment");
const btn_reset = document.querySelector(".btn-reset");
const counter = document.querySelector(".count-number");
const username = document.querySelector(".form-input");
const error_message = document.querySelector(".error-msg");
const welcome_msg = document.querySelector(".welcome-msg");
const jsForm = document.querySelector(".js-form");

btn_inc.addEventListener("click", () => {
  counter.textContent = increment();
});

btn_reset.addEventListener("click", () => {
  counter.textContent = reset();
});

jsForm.addEventListener("submit", (sub) => {
  sub.preventDefault();

  const name = username.value.trim();

  if (name.length < 3) {
    welcome_msg.textContent = "";
    error_message.textContent = "Error: Please enter at least 3 characters";
    error_message.style.color = "red";
  } else {
    error_message.textContent = "";
    welcome_msg.textContent = `Welcome, ${name}!`;
    welcome_msg.style.color = "green";
    username.value = "";
  }
});
