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

// Curried 3-level filter: filterByField(field)(value)(array)
// First two calls return new functions (currying).
// The third call executes the filter.
const filterByField = (field) => (value) => (arr) =>
  arr.filter((obj) => equalsIgnoreCase(obj[field], value));

// Reduce: scan an array and return the object with the highest numeric field.
// Returns null for an empty array.
const getMaxByField = (field) => (arr) =>
  arr.length === 0
    ? null
    : arr.reduce(
        (best, curr) =>
          curr[field] !== null && curr[field] > best[field] ? curr : best,
        arr[0]
      );

// Reduce: accumulate sum and count of non-null numeric fields in one pass.
// Returns { sum, count } so the caller can compute the average.
const getSumByField = (field) => (arr) =>
  arr.reduce(
    (acc, obj) =>
      obj[field] !== null
        ? { sum: acc.sum + obj[field], count: acc.count + 1 }
        : acc,
    { sum: 0, count: 0 }
  );

// ============================================================
// PARTIAL APPLICATIONS
// Supply the first argument to the curried utilities above to
// create named, reusable functions for common fields.
// ============================================================

// Fix the field to 'Manufacturer' — partial application of filterByField
const filterByManufacturer = filterByField('Manufacturer');

// Fix the field to 'Charging_Type' — partial application of filterByField
const filterByChargingType = filterByField('Charging_Type');

// Fix the field to 'Range_km' — partial application of getMaxByField
const getMaxRangeVehicle = getMaxByField('Range_km');

// Fix the field to 'Units_Sold_2024' — partial application of getMaxByField
const getMaxUnitsSold = getMaxByField('Units_Sold_2024');

// ============================================================
// PURE OPERATION FUNCTIONS
// ============================================================

// a. Count vehicles matching a manufacturer OR model name.
// Op a uses an OR condition across two fields, so we write a
// custom filter rather than forcing filterByManufacturer.
const countVehiclesByManufacturer = (input) => (arr) =>
  arr.filter(
    (v) =>
      equalsIgnoreCase(v.Manufacturer, input) ||
      equalsIgnoreCase(v.Model, input)
  ).length;

// b. Return unique model names for a given manufacturer.
// filterByManufacturer (partial) narrows to the right brand,
// map extracts the Model field, Set removes duplicates.
const getModelsByManufacturer = (manufacturer) => (arr) => [
  ...new Set(filterByManufacturer(manufacturer)(arr).map(getField('Model'))),
];

// c. Return the vehicle object with the longest Range_km for a manufacturer.
// Chain: partial filter → null guard → reduce (max).
const getLongestRangeModel = (manufacturer) => (arr) =>
  getMaxRangeVehicle(
    filterByManufacturer(manufacturer)(arr).filter((v) => v.Range_km !== null)
  );

// d. Return the average Charge_Time_hr for a given Charging_Type.
// filterByChargingType (partial) narrows to the type, then
// getSumByField accumulates sum and count in one reduce pass.
const getAvgChargeTime = (type) => (arr) => {
  const { sum, count } = getSumByField('Charge_Time_hr')(
    filterByChargingType(type)(arr)
  );
  return count === 0 ? null : sum / count;
};

// e. Return the top 5 safest vehicles from 2025.
// Chained filter → sort → slice — no intermediate variables needed.
const getTop5Safest2025 = (arr) =>
  arr
    .filter((v) => v.Year === 2025 && v.Safety_Rating !== null)
    .sort((a, b) => b.Safety_Rating - a.Safety_Rating)
    .slice(0, 5);

// f. Return the vehicle with the highest Units_Sold_2024.
// getMaxUnitsSold is the partial application of getMaxByField.
const getBestSelling2024 = (arr) =>
  getMaxUnitsSold(arr.filter((v) => v.Units_Sold_2024 !== null));
