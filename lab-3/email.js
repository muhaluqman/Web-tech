// local part, one @, domain with at least one dot, letters-only ending (2+)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

const input = document.getElementById("email");
const msg = document.getElementById("msg");

input.addEventListener("input", () => {
  const value = input.value.trim();
  input.classList.remove("ok", "err");
  msg.className = "msg";

  if (value === "") {
    msg.textContent = "";
  } else if (EMAIL_RE.test(value)) {
    input.classList.add("ok");
    msg.classList.add("ok");
    msg.textContent = "✓ Looks like a valid email.";
  } else {
    input.classList.add("err");
    msg.classList.add("err");
    msg.textContent = "Enter an email like name@example.com.";
  }
});
