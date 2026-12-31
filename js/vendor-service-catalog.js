(function () {
  "use strict";

  window.WeddingVendorServiceCatalog = {
    vehicles: {
      label: "Wedding Vehicles",
      description: "Wedding cars, vintage rides and guest transport.",
      href: "../services/vehicles.html",
      icon: "bi-truck-front",
      cardClass: "category-vehicles",
      fields: [
        { name: "listingName", label: "Listing title", type: "text" },
        { name: "vehicleType", label: "Vehicle type", type: "text" },
        { name: "makeModel", label: "Make and model", type: "text" },
        { name: "capacity", label: "Passenger capacity", type: "number", min: "1", step: "1" },
        { name: "price", label: "Price per booking (INR)", type: "number", min: "0", step: "0.01" },
        { name: "city", label: "Service city", type: "text" },
        { name: "description", label: "Description and included services", type: "textarea", wide: true }
      ]
    },
    venues: {
      label: "Venues and Tents",
      description: "Wedding venues, tents and celebration spaces.",
      href: "../services/tents.html",
      icon: "bi-house-heart",
      cardClass: "category-tents",
      fields: [
        { name: "listingName", label: "Listing title", type: "text" },
        { name: "venueType", label: "Venue or tent type", type: "text" },
        { name: "guestCapacity", label: "Guest capacity", type: "number", min: "1", step: "1" },
        { name: "price", label: "Starting price per event (INR)", type: "number", min: "0", step: "0.01" },
        { name: "city", label: "Service city", type: "text" },
        { name: "address", label: "Area or address", type: "text" },
        { name: "facilities", label: "Facilities and amenities", type: "textarea", wide: true },
        { name: "description", label: "Description", type: "textarea", wide: true }
      ]
    },
    decor: {
      label: "Stages and Decor",
      description: "Mandaps, stages, lighting and decorations.",
      href: "../services/stages.html",
      icon: "bi-stars",
      cardClass: "category-stages",
      fields: [
        { name: "listingName", label: "Package or listing title", type: "text" },
        { name: "decorType", label: "Decor service type", type: "text" },
        { name: "theme", label: "Theme or style", type: "text" },
        { name: "price", label: "Package starting price (INR)", type: "number", min: "0", step: "0.01" },
        { name: "setupArea", label: "Setup area or coverage", type: "text" },
        { name: "city", label: "Service city", type: "text" },
        { name: "description", label: "Package details", type: "textarea", wide: true }
      ]
    },
    catering: {
      label: "Food and Catering",
      description: "Wedding menus, caterers and live food stations.",
      href: "../services/food.html",
      icon: "bi-cup-hot",
      cardClass: "category-food",
      fields: [
        { name: "listingName", label: "Package or listing title", type: "text" },
        { name: "cuisine", label: "Cuisine types", type: "text" },
        { name: "pricePerPlate", label: "Price per plate (INR)", type: "number", min: "0", step: "0.01" },
        { name: "minimumGuests", label: "Minimum guest count", type: "number", min: "1", step: "1" },
        { name: "city", label: "Service city", type: "text" },
        { name: "menu", label: "Menu or food station details", type: "textarea", wide: true },
        { name: "description", label: "Package details", type: "textarea", wide: true }
      ]
    },
    dresses: {
      label: "Wedding Dresses",
      description: "Bridal, groom and celebration wear.",
      href: "../services/dresses.html",
      icon: "bi-bag-heart",
      cardClass: "category-dresses",
      fields: [
        { name: "listingName", label: "Listing title", type: "text" },
        { name: "garmentType", label: "Garment type", type: "text" },
        { name: "sizes", label: "Available sizes", type: "text" },
        { name: "price", label: "Price (INR)", type: "number", min: "0", step: "0.01" },
        { name: "city", label: "Store or service city", type: "text" },
        { name: "customization", label: "Customization or rental options", type: "text" },
        { name: "description", label: "Product details", type: "textarea", wide: true }
      ]
    },
    other: {
      label: "Other Wedding Services",
      description: "Other services for wedding celebrations.",
      href: "../services/index.html",
      icon: "bi-stars",
      cardClass: "category-stages",
      fields: [
        { name: "listingName", label: "Listing title", type: "text" },
        { name: "serviceType", label: "Service type", type: "text" },
        { name: "price", label: "Starting price (INR)", type: "number", min: "0", step: "0.01" },
        { name: "city", label: "Service city", type: "text" },
        { name: "description", label: "Service details", type: "textarea", wide: true }
      ]
    }
  };
})();
