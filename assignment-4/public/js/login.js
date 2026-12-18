const form = document.getElementById("login-form");
const error = document.getElementById("form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: form.elements.email.value.trim(),
      password: form.elements.password.value,
    }),
  }).then((response) =>
    response.json().then((data) => {
      if (response.ok) {
        localStorage.setItem("token", data.token); // remember that we are logged in
        location.href = "../shop/index.html";
      } else {
        error.textContent = data.error;
      }
    })
  );
});
