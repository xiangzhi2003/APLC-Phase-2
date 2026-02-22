// ============================================================
// Phase 2: Functional Programming Refactor
// Electric Vehicle Analysis — Functional Solution
// ============================================================

// Load the electric vehicles dataset
let vehicles = [];

fetch('./electric_vehicles_dataset.json')
  .then((response) => response.json())
  .then((data) => {
    vehicles = data;
    loadChargingTypes();
  });
