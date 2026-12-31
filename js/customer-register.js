(function () {
  "use strict";

  const form = document.getElementById("customerRegistration");
  const message = document.getElementById("registrationMessage");
  const loginLink = document.getElementById("loginFallback");

  if (!form || !message || !loginLink) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const profile = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      city: String(formData.get("city") || "").trim(),
      weddingDate: String(formData.get("weddingDate") || ""),
      createdAt: new Date().toISOString()
    };

    if (!window.WeddingStorage.set("customer_profile", profile)) {
      message.textContent = "We couldn't save your profile in this browser. Check storage availability and try again.";
      message.classList.add("is-error");
      return;
    }

    if (!window.WeddingAuth.setSession({
      role: "customer",
      email: profile.email,
      name: profile.name,
      signedInAt: new Date().toISOString()
    })) {
      message.textContent = "Your profile was saved, but automatic sign-in couldn't be saved. Please log in with your registered email.";
      message.classList.add("is-error");
      loginLink.hidden = false;
      return;
    }

    message.textContent = "Registration successful. Redirecting you to all services...";
    message.classList.remove("is-error");
    form.querySelector('button[type="submit"]').disabled = true;
    window.setTimeout(function () {
      window.location.assign("../services/index.html");
    }, 1000);
  });
})();
