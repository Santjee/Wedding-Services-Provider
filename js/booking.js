(function () {
  "use strict";
  window.WeddingBooking = {
    getAll: () => window.WeddingStorage.get("wedding_bookings", []),
    add: function (booking) {
      const bookings = this.getAll();
      bookings.push({ id: Date.now(), status: "pending", ...booking });
      return window.WeddingStorage.set("wedding_bookings", bookings);
    }
  };
})();
