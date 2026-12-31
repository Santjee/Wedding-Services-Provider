(function () {
  "use strict";

  const form = document.getElementById("providerRegistration");
  const message = document.getElementById("registrationMessage");
  const loginLink = document.getElementById("loginFallback");

  if (!form || !message || !loginLink) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const services = formData.getAll("services").map(String);
    if (services.length === 0) {
      message.textContent = "Select at least one service you provide.";
      message.classList.add("is-error");
      form.querySelector('input[name="services"]').focus();
      return;
    }

    const profile = {
      name: String(formData.get("name") || "").trim(),
      businessName: String(formData.get("businessName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      services,
      city: String(formData.get("city") || "").trim(),
      createdAt: new Date().toISOString()
    };

    if (!window.WeddingStorage.set("vendor_profile", profile)) {
      message.textContent = "We couldn't save your profile in this browser. Check storage availability and try again.";
      message.classList.add("is-error");
      return;
    }

    if (!window.WeddingAuth.setSession({
      role: "vendor",
      email: profile.email,
      name: profile.name,
      signedInAt: new Date().toISOString()
    })) {
      message.textContent = "Your profile was saved, but automatic sign-in couldn't be saved. Please log in with your registered email.";
      message.classList.add("is-error");
      loginLink.hidden = false;
      return;
    }

    message.textContent = "Registration successful. Next, add details and photos for your services...";
    message.classList.remove("is-error");
    form.querySelector('button[type="submit"]').disabled = true;
    window.setTimeout(function () {
      window.location.assign("service-details.html");
    }, 1000);
  });
})();
