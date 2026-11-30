(() => {
  const version = "moldova-demo-prices-2026-11";
  const prices = {
    door: {
      "Interior panel": [3200, 3650, 4100, 4550, 5000],
      "Flush interior": [2900, 3300, 3700, 4100, 4500],
      "French double": [7500, 8500, 9500, 10500, 11500],
      "Barn sliding": [5500, 6500, 7500, 8500, 9500],
      "Glass sliding": [9000, 11000, 13000, 15000, 18000],
      "Pivot entry": [16000, 19000, 22000, 26000, 30000],
      "Security entry": [8000, 10500, 13000, 16000, 20000],
      "Garage sectional": [14000, 18000, 22000, 26000, 32000],
      "Folding interior": [4000, 4800, 5600, 6400, 7200],
      "Dutch exterior": [7500, 9500, 11500, 13500, 16000]
    },
    hardware: {
      Handles: [250, 400, 550, 800, 1200], Knobs: [180, 250, 350, 500, 750],
      Hinges: [60, 100, 160, 300, 600], Locks: [150, 250, 400, 650, 1000],
      Latches: [70, 100, 150, 220, 350], "Pull Handles": [300, 450, 650, 900, 1300],
      "Door Stops": [80, 120, 180, 250, 350], Closers: [900, 1300, 1700, 2200, 3000],
      Hooks: [80, 120, 170, 230, 320], Escutcheons: [60, 90, 130, 180, 250]
    }
  };
  window.OpenDoorsPricing = {
    version,
    priceFor(product, ordinal = 0) {
      const kind = product[5] === "hardware" ? "hardware" : "door";
      const category = product[4] || product[1];
      const band = prices[kind][category];
      return band ? band[Math.min(ordinal, band.length - 1)] : product[2];
    },
    apply(products) {
      const seen = Object.create(null);
      products.forEach(product => {
        const group = `${product[5] === "hardware" ? "hardware" : "door"}:${product[4] || product[1]}`;
        const ordinal = seen[group] || 0;
        product[2] = this.priceFor(product, ordinal);
        seen[group] = ordinal + 1;
      });
      return products;
    }
  };
})();
