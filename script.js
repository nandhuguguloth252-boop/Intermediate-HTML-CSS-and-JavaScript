// CONTACT FORM VALIDATION
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", e => {
  e.preventDefault();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const email = email.value;

  if (!emailPattern.test(document.getElementById("email").value)) {
    msg.style.color = "red";
    msg.textContent = "Invalid email format";
  } else {
    msg.style.color = "green";
    msg.textContent = "Message sent successfully!";
    form.reset();
  }
});

// TODO LIST
function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value) return;

  const li = document.createElement("li");
  li.innerHTML = `${input.value} <button onclick="this.parentElement.remove()">❌</button>`;
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
