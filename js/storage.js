(function () {
  "use strict";

  const Storage = {
    get(key, fallback = []) {
      try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
      } catch (error) {
        console.warn("Could not read local data:", error);
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        console.warn("Could not save local data:", error);
        return false;
      }
    },
    remove(key) {
      localStorage.removeItem(key);
    }
  };

  window.WeddingStorage = Storage;
})();
