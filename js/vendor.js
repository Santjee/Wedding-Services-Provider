(function () {
  "use strict";
  window.WeddingVendor = {
    getServices: () => window.WeddingStorage.get("vendor_services", []),
    saveService: function (service) {
      const services = this.getServices();
      services.push(service);
      return window.WeddingStorage.set("vendor_services", services);
    }
  };
})();
