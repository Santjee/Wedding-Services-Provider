(function () {
  "use strict";
  window.WeddingAdmin = {
    getBookings: () => window.WeddingStorage.get("wedding_bookings", [])
  };
})();
