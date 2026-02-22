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

// ============================================================
// PURE UTILITY LAYER
// Arrow functions with no side effects — no DOM access here.
// ============================================================

// Case-insensitive string comparison (arrow function)
const equalsIgnoreCase = (s1, s2) =>
  s1 && s2 ? s1.toLowerCase() === s2.toLowerCase() : false;

// Curried field accessor: getField('Model')({ Model: 'iX3' }) => 'iX3'
// Used as a map callback to extract a single field from an object.
const getField = (field) => (obj) => obj[field];
