(function () {
  "use strict";

  const year = document.getElementById("currentYear");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const searchForm = document.getElementById("homeSearch");
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(searchForm);
      const service = String(data.get("service") || "").trim();
      const location = String(data.get("location") || "").trim();
      const params = new URLSearchParams();
      if (service) params.set("service", service);
      if (location) params.set("location", location);
      window.location.href = "services/vehicles.html" + (params.size ? "?" + params.toString() : "");
    });
  }
})();
