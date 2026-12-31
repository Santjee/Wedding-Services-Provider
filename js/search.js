(function () {
  "use strict";
  window.WeddingSearch = {
    filter(items, query) {
      const normalized = String(query || "").trim().toLowerCase();
      if (!normalized) return items;
      return items.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(normalized)
        )
      );
    }
  };
})();
