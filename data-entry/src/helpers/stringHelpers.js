// stringHelpers.js

(
  function setupStringHelpers() {
    if (!String.prototype.toTitleCase) {
      Object.defineProperty(String.prototype, "toTitleCase", {
        value: function () {
          return this
            .toLowerCase()
            .replace(/\b\w/g, c => c.toUpperCase());
        },
        writable: true,
        configurable: true,
      });
    }
  }
)();
