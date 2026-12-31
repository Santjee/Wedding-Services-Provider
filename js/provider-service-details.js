(function () {
  "use strict";

  const form = document.getElementById("providerServiceDetails");
  const sectionsContainer = document.getElementById("serviceDetailsSections");
  const message = document.getElementById("serviceDetailsMessage");
  const errorMessage = document.getElementById("serviceDetailsError");
  const backLink = document.getElementById("serviceDetailsBack");
  const serviceCatalog = window.WeddingVendorServiceCatalog;
  const profile = window.WeddingStorage.get("vendor_profile", null);
  const manageMode = new URLSearchParams(window.location.search).get("mode") === "manage";
  const pendingServices = manageMode
    ? window.WeddingStorage.get("vendor_pending_services", null)
    : null;
  const storedListings = window.WeddingStorage.get("vendor_service_details", []);
  const existingListings = Array.isArray(storedListings) ? storedListings : [];
  const existingByService = new Map(
    (manageMode ? existingListings : []).map((listing) => [listing.service, listing])
  );

  if (!form || !sectionsContainer || !message || !errorMessage || !backLink || !serviceCatalog) return;

  const requestedServices = manageMode ? pendingServices : profile && profile.services;
  const serviceIds = Array.isArray(requestedServices)
    ? requestedServices.filter((service) => Object.prototype.hasOwnProperty.call(serviceCatalog, service))
    : [];

  if (serviceIds.length === 0) {
    errorMessage.textContent = manageMode
      ? "We couldn't find your pending service selection. Return to Manage Services and try again."
      : "We couldn't find your selected services. Please start provider registration again.";
    errorMessage.hidden = false;
    form.hidden = true;
    return;
  }

  if (manageMode) {
    backLink.href = "services.html";
    backLink.textContent = "Back to manage services";
  }

  function makeField(serviceId, field) {
    const wrapper = document.createElement("div");
    wrapper.className = field.wide ? "col-12" : "col-md-6";

    const id = "detail-" + serviceId + "-" + field.name;
    const label = document.createElement("label");
    label.className = "form-label";
    label.htmlFor = id;
    label.textContent = field.label;

    const control = field.type === "textarea"
      ? document.createElement("textarea")
      : document.createElement("input");
    control.className = "form-control";
    control.id = id;
    control.name = serviceId + "-" + field.name;
    control.dataset.detailField = field.name;
    control.required = true;

    if (field.type === "textarea") {
      control.rows = 3;
      control.maxLength = 1200;
    } else {
      control.type = field.type;
      if (field.type === "text") control.maxLength = 120;
      if (field.min) control.min = field.min;
      if (field.step) control.step = field.step;
    }

    wrapper.append(label, control);
    return wrapper;
  }

  serviceIds.forEach((serviceId) => {
    const service = serviceCatalog[serviceId];
    const existingListing = existingByService.get(serviceId);
    const section = document.createElement("fieldset");
    section.className = "service-details-section";
    section.dataset.serviceKey = serviceId;

    const legend = document.createElement("legend");
    legend.textContent = service.label;
    const description = document.createElement("p");
    description.className = "text-secondary";
    description.textContent = service.description;
    const fields = document.createElement("div");
    fields.className = "row g-3";

    service.fields.forEach((field) => {
      const wrapper = makeField(serviceId, field);
      const input = wrapper.querySelector("[data-detail-field]");
      const savedValue = existingListing && existingListing.fields
        ? existingListing.fields[field.name]
        : "";
      if (savedValue !== undefined && savedValue !== null) input.value = String(savedValue);
      fields.append(wrapper);
    });

    const imageWrapper = document.createElement("div");
    imageWrapper.className = "col-12";
    const imageId = "service-image-" + serviceId;
    const imageLabel = document.createElement("label");
    imageLabel.className = "form-label";
    imageLabel.htmlFor = imageId;
    imageLabel.textContent = "Service photo";
    const imageInput = document.createElement("input");
    imageInput.className = "form-control";
    imageInput.id = imageId;
    imageInput.type = "file";
    imageInput.accept = "image/jpeg,image/png,image/webp";
    imageInput.dataset.serviceImage = serviceId;
    const savedImage = existingListing && typeof existingListing.image === "string"
      && existingListing.image.startsWith("data:image/jpeg;base64,")
      ? existingListing.image
      : "";
    imageInput.required = !savedImage;
    const preview = document.createElement("img");
    preview.className = "service-image-preview";
    preview.alt = "Selected " + service.label + " photo preview";
    preview.hidden = !savedImage;
    if (savedImage) preview.src = savedImage;
    const imageHint = document.createElement("small");
    imageHint.className = "form-text text-secondary";
    imageHint.textContent = savedImage
      ? "Current photo shown. Choose another image only if you want to replace it."
      : "Add a photo for this service.";

    imageInput.addEventListener("change", function () {
      const file = imageInput.files && imageInput.files[0];
      if (!file) {
        if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
        delete preview.dataset.objectUrl;
        if (savedImage) {
          preview.src = savedImage;
          preview.hidden = false;
        } else {
          preview.removeAttribute("src");
          preview.hidden = true;
        }
        return;
      }
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      const objectUrl = URL.createObjectURL(file);
      preview.src = objectUrl;
      preview.dataset.objectUrl = objectUrl;
      preview.hidden = false;
      errorMessage.hidden = true;
      errorMessage.textContent = "";
    });

    imageWrapper.append(imageLabel, imageInput, imageHint, preview);
    fields.append(imageWrapper);
    section.append(legend, description, fields);
    sectionsContainer.append(section);
  });

  function compressImage(file) {
    const supportedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!supportedTypes.includes(file.type)) {
      return Promise.reject(new Error("Choose a JPG, PNG, or WebP image."));
    }
    if (file.size > 10 * 1024 * 1024) {
      return Promise.reject(new Error("Each image must be smaller than 10 MB."));
    }

    return new Promise((resolve, reject) => {
      const image = new Image();
      const objectUrl = URL.createObjectURL(file);
      image.onload = function () {
        URL.revokeObjectURL(objectUrl);
        if (!image.naturalWidth || !image.naturalHeight) {
          reject(new Error("One of the selected images has invalid dimensions."));
          return;
        }
        try {
          let scale = Math.min(1, 960 / Math.max(image.naturalWidth, image.naturalHeight));
          for (let attempt = 0; attempt < 5; attempt += 1) {
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
            canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
            const context = canvas.getContext("2d");
            if (!context) {
              reject(new Error("Your browser couldn't process the selected image."));
              return;
            }
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL("image/jpeg", 0.68);
            if (dataUrl.length <= 250000) {
              resolve(dataUrl);
              return;
            }
            scale *= 0.8;
          }
          reject(new Error("An image is still too large after resizing. Choose a smaller image and try again."));
        } catch (error) {
          reject(new Error("Your browser couldn't process the selected image."));
        }
      };
      image.onerror = function () {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("One of the selected images couldn't be opened. Try another image."));
      };
      image.src = objectUrl;
    });
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    message.textContent = "Processing service photos...";
    message.classList.remove("is-error");
    errorMessage.hidden = true;
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
      const listings = await Promise.all(serviceIds.map(async (serviceId) => {
        const section = sectionsContainer.querySelector('[data-service-key="' + serviceId + '"]');
        const service = serviceCatalog[serviceId];
        const existingListing = existingByService.get(serviceId);
        const fields = {};
        service.fields.forEach((field) => {
          const input = section.querySelector('[data-detail-field="' + field.name + '"]');
          fields[field.name] = field.type === "number" ? Number(input.value) : input.value.trim();
        });
        const imageInput = section.querySelector('[data-service-image="' + serviceId + '"]');
        const uploadedImage = imageInput.files[0];
        const image = uploadedImage
          ? await compressImage(uploadedImage)
          : existingListing && existingListing.image;
        if (!image) throw new Error("Add a photo for " + service.label + " before saving.");
        return {
          service: serviceId,
          serviceTitle: service.label,
          fields,
          image,
          createdAt: new Date().toISOString()
        };
      }));

      if (!window.WeddingStorage.set("vendor_service_details", listings)) {
        throw new Error("We couldn't save the service details in this browser. Check available storage and try again.");
      }

      if (manageMode) {
        const updatedProfile = { ...profile, services: serviceIds, updatedAt: new Date().toISOString() };
        if (!window.WeddingStorage.set("vendor_profile", updatedProfile)) {
          const restored = window.WeddingStorage.set("vendor_service_details", existingListings);
          throw new Error(restored
            ? "We couldn't update your provider profile, so your previous service listings were restored. Try again."
            : "We couldn't update your provider profile or restore your previous listings. Check browser storage before trying again.");
        }
        window.WeddingStorage.remove("vendor_pending_services");
      }

      message.textContent = "Service details saved. Opening your provider details...";
      window.setTimeout(function () {
        window.location.assign("registration-success.html");
      }, 1000);
    } catch (error) {
      console.error("Could not save provider service details:", error);
      message.textContent = "";
      errorMessage.textContent = error instanceof Error
        ? error.message
        : "We couldn't process the service details. Please try again.";
      errorMessage.hidden = false;
      submitButton.disabled = false;
    }
  });

  window.addEventListener("pagehide", function () {
    sectionsContainer.querySelectorAll(".service-image-preview").forEach((preview) => {
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
    });
  });
})();
