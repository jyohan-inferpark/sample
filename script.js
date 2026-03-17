// ==========================
// 1. Welcome Message
// ==========================
window.onload = function () {
  console.log("Website Loaded Successfully 🚀");
};

// ==========================
// 2. Dark Mode Toggle
// ==========================
const toggleBtn = document.getElementById("darkModeToggle");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}

// ==========================
// 3. Dynamic Greeting
// ==========================
const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();
  let message = "Hello";

  if (hour < 12) message = "Good Morning ☀️";
  else if (hour < 18) message = "Good Afternoon 🌤️";
  else message = "Good Evening 🌙";

  greeting.innerText = message;
}

// ==========================
// 4. Add New Project (Button Click)
// ==========================
const addBtn = document.getElementById("addProject");

if (addBtn) {
  addBtn.addEventListener("click", () => {
    const container = document.querySelector(".container");

    const newCard = document.createElement("div");
    newCard.classList.add("card");

    newCard.innerHTML = `
      <h2>New Project</h2>
      <p>This project was added using JavaScript!</p>
    `;

    container.appendChild(newCard);
  });
}
