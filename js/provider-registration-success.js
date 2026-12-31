(function () {
  "use strict";

  const profile = window.WeddingStorage.get("vendor_profile", null);
  const listings = window.WeddingStorage.get("vendor_service_details", []);
  const catalog = window.WeddingVendorServiceCatalog;
  const heading = document.getElementById("providerWelcome");
  const serviceGrid = document.getElementById("selectedProviderServices");
  const errorMessage = document.getElementById("providerProfileError");

  if (!heading || !serviceGrid || !errorMessage || !catalog) return;

  const activeServices = profile && Array.isArray(profile.services)
    ? new Set(profile.services)
    : new Set();
  const activeListings = Array.isArray(listings)
    ? listings.filter((listing) => listing && activeServices.has(listing.service))
    : [];

  if (activeListings.length === 0) {
    errorMessage.textContent = "No saved service details were found. Please add your service details and photos first.";
    errorMessage.hidden = false;
    return;
  }

  if (profile && profile.name) {
    heading.textContent = "Your service listings, " + profile.name;
  }

  activeListings.forEach((listing) => {
    const service = listing && catalog[listing.service];
    if (!service || !listing.fields || typeof listing.fields !== "object") return;

    const card = document.createElement("article");
    card.className = "provider-listing-card";

    if (typeof listing.image === "string" && listing.image.startsWith("data:image/jpeg;base64,")) {
      const image = document.createElement("img");
      image.className = "provider-listing-image";
      image.src = listing.image;
      image.alt = service.label + " service photo";
      card.append(image);
    }

    const content = document.createElement("div");
    content.className = "provider-listing-content";
    const category = document.createElement("p");
    category.className = "eyebrow";
    category.textContent = service.label;
    const title = document.createElement("h2");
    title.textContent = String(listing.fields.listingName || service.label);
    const details = document.createElement("dl");
    details.className = "provider-listing-details";

    service.fields.forEach((field) => {
      const value = listing.fields[field.name];
      if (value === undefined || value === null || value === "") return;
      const row = document.createElement("div");
      row.className = "provider-listing-detail";
      const label = document.createElement("dt");
      label.textContent = field.label;
      const valueElement = document.createElement("dd");
      valueElement.textContent = String(value);
      row.append(label, valueElement);
      details.append(row);
    });

    const serviceLink = document.createElement("a");
    serviceLink.className = "btn btn-outline-success mt-3";
    serviceLink.href = service.href;
    serviceLink.textContent = "View service category";
    content.append(category, title, details, serviceLink);
    card.append(content);
    serviceGrid.append(card);
  });

  if (serviceGrid.childElementCount === 0) {
    errorMessage.textContent = "The saved service details couldn't be displayed. Please add your details again.";
    errorMessage.hidden = false;
  }
})();
