import { subtract, multiply } from "./index.js";

import message from "./index.js";

const message = document.getElementById("message");
const button = document.getElementById("change");

console.log("page load");

//event handling , template string

function handleClick() {
  message.innerHTML = `<h1>Hi,</h1>
  <p>i am learning javascript</p>
  `;
}

button.addEventListener("click", handleClick);

//import,export

function add() {
  console.log("add...");
}

add();

subtract();
multiply();

message();
