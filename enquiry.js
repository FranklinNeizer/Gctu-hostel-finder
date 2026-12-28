const form = document.getElementById("enquiry-form");
const statusText = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name.length < 2 || message.length < 10) {
    statusText.textContent = "Enter a name (2+ characters) and a message (10+ characters).";
    return;
  }

  statusText.textContent = "Thank you, " + name + ". Your demo enquiry passed the checks.";
  form.reset();
});