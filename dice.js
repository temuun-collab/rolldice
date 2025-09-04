const container = document.createElement("div");

const container1 = document.createElement("div");
container.appendChild(container1);

const button = document.createElement("button");
button.classList.add("button");
container1.appendChild(button);

const button1 = document.createElement("button");
button1.classList.add("button1");
button1.innerText = "Roll dice";
container1.appendChild(button1);

document.body.appendChild(container);
