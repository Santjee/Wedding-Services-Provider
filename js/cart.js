(function () {
  "use strict";
  window.WeddingCart = {
    getAll: () => window.WeddingStorage.get("wedding_cart", []),
    add: function (item) {
      const cart = this.getAll();
      cart.push(item);
      return window.WeddingStorage.set("wedding_cart", cart);
    }
  };
})();
