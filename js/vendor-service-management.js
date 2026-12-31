(function () {
  "use strict";

  const form = document.getElementById("vendorServiceManager");
  const options = document.getElementById("vendorServiceOptions");
  const errorMessage = document.getElementById("serviceManagerError");
  const message = document.getElementById("serviceManagerMessage");
  const registerLink = document.getElementById("providerRegisterLink");
  const profile = window.WeddingStorage.get("vendor_profile", null);
  const catalog = window.WeddingVendorServiceCatalog;

  if (!form || !options || !errorMessage || !message || !registerLink || !catalog) return;

  if (!profile || !Array.isArray(profile.services)) {
    errorMessage.textContent = "No provider profile was found in this browser. Register first to manage your services.";
    errorMessage.hidden = false;
    form.hidden = true;
    registerLink.hidden = false;
    return;
  }

  Object.entries(catalog).forEach(([serviceId, service]) => {
    const label = document.createElement("label");
    label.className = "service-option";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "services";
    checkbox.value = serviceId;
    checkbox.checked = profile.services.includes(serviceId);
    const text = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = service.label;
    const description = document.createElement("small");
    description.textContent = service.description;
    text.append(title, description);
    label.append(checkbox, text);
    options.append(label);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const services = Array.from(form.querySelectorAll('input[name="services"]:checked'))
      .map((input) => input.value);

    if (services.length === 0) {
      errorMessage.textContent = "Select at least one service to continue.";
      errorMessage.hidden = false;
      form.querySelector('input[name="services"]').focus();
      return;
    }

    if (!window.WeddingStorage.set("vendor_pending_services", services)) {
      errorMessage.textContent = "We couldn't save your service selection in this browser. Check storage availability and try again.";
      errorMessage.hidden = false;
      return;
    }

    errorMessage.hidden = true;
    message.textContent = "Opening the details for your selected services...";
    form.querySelector('button[type="submit"]').disabled = true;
    window.location.assign("service-details.html?mode=manage");
  });
})();
