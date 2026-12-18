const form = document.getElementById("register-form");
const error = document.getElementById("form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: form.elements.email.value.trim(),
      password: form.elements.password.value,
    }),
  }).then((response) =>
    response.json().then((data) => {
      if (response.ok) {
        location.href = "login.html"; // account created, now sign in
      } else {
        error.textContent = data.error;
      }
    })
  );
});
