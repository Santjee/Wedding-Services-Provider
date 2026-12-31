(function () {
  "use strict";

  const form = document.getElementById("loginForm");
  const message = document.getElementById("loginMessage");

  if (!form || !message) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const result = window.WeddingAuth.signIn(
      String(formData.get("role") || ""),
      String(formData.get("email") || "")
    );

    if (!result.success) {
      message.textContent = result.message;
      message.classList.add("is-error");
      return;
    }

    message.textContent = "Signed in. Opening your dashboard...";
    message.classList.remove("is-error");
    form.querySelector('button[type="submit"]').disabled = true;
    window.setTimeout(function () {
      window.location.assign(result.destination);
    }, 350);
  });
})();
