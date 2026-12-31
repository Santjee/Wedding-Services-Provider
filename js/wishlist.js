(function () {
  "use strict";
  window.WeddingWishlist = {
    getAll: () => window.WeddingStorage.get("wedding_wishlist", []),
    toggle: function (item) {
      let wishlist = this.getAll();
      const exists = wishlist.some((entry) => entry.id === item.id);
      wishlist = exists
        ? wishlist.filter((entry) => entry.id !== item.id)
        : [...wishlist, item];
      window.WeddingStorage.set("wedding_wishlist", wishlist);
      return !exists;
    }
  };
})();
