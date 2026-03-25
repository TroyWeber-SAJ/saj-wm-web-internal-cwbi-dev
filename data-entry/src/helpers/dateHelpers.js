// dateHelper.js

(
  function setupSnapToHour() {
    if (!Date.prototype.snapToHour) {
      Object.defineProperty(Date.prototype, "snapToHour",
        {
          value: function () {
            const date = new Date(this);
            date.setMinutes(0, 0, 0)
            return date
          },
          writable: true,
          configurable: true,
          enumerable: false, // recommended for prototype helpers
        })
    }
  }
)();