document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");
  if (name.length < 3 || password.length < 6) {
    message.textContent = "Name needs 3 and password 6 characters.";
  } else {
    message.textContent = "Registration successful!";
  }
});
