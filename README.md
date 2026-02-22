# APLC Phase 2 — Functional Programming Refactor

**Advanced Programming Language Concepts Assignment**
**Phase 2: Declarative / Functional Programming**

---

## Overview

This project is a functional programming refactor of the Phase 1 imperative solution. It analyses a dataset of **3,022 electric vehicles and plug-in models** using JavaScript functional programming techniques and a Prolog logic programming implementation.

The same 6 operations from Phase 1 are re-implemented without any `for` loops or mutable state — replaced entirely with higher-order functions, currying, partial application, and arrow functions.

---

## Files

| File | Description |
|------|-------------|
| `EV_analysis_functional.html` | Web interface — same layout as Phase 1, links to functional JS |
| `analysis_functional.js` | Main functional JavaScript solution |
| `ev_prolog.pl` | Prolog implementation for Operation 3 (SWI-Prolog) |
| `electric_vehicles_dataset.json` | Dataset — 3,022 EV records |

---

## How to Run

### JavaScript (Web Interface)

Since `fetch()` requires HTTP, open via a local server:

- **VS Code:** Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, right-click `EV_analysis_functional.html` → **Open with Live Server**
- **Node.js:** `npx serve .` then open the URL shown

Then open `EV_analysis_functional.html` in your browser.

### Prolog (SWI-Prolog)

1. Install [SWI-Prolog](https://www.swi-prolog.org/download/stable)
2. Open SWI-Prolog and run:

```prolog
?- [ev_prolog].
?- longest_range_vehicle('Mini', Model, Range).
?- longest_range_vehicle('BMW', Model, Range).
```

---

## Operations

| # | Operation | Input |
|---|-----------|-------|
| a | Total vehicles by manufacturer/model | Text input |
| b | List all models from a manufacturer | Text input |
| c | Model with the longest driving range | Text input |
| d | Average charging time by charging type | Dropdown |
| e | Top 5 safest vehicles in 2025 | None |
| f | Best-selling EV in 2024 | None |

---

## Functional Programming Concepts Applied

### Arrow Functions
All utility and operation functions are written as arrow functions (`=>`), replacing the `function` keyword declarations from Phase 1.

```js
const equalsIgnoreCase = (s1, s2) =>
  s1 && s2 ? s1.toLowerCase() === s2.toLowerCase() : false;
```

### Currying
Functions are split into multiple single-argument levels. Each call returns a new function until all arguments are provided.

```js
// 3-level curried filter
const filterByField = (field) => (value) => (arr) =>
  arr.filter((obj) => equalsIgnoreCase(obj[field], value));

// Usage: filterByField('Manufacturer')('Mini')(vehicles)
```

### Partial Application
The first argument of a curried function is pre-fixed to create a named, reusable specialised function.

```js
const filterByManufacturer = filterByField('Manufacturer'); // partial application
const filterByChargingType = filterByField('Charging_Type');
const getMaxRangeVehicle   = getMaxByField('Range_km');
const getMaxUnitsSold      = getMaxByField('Units_Sold_2024');
```

### Higher-Order Functions

**`filter`** — replaces for-loops that collect matching items:
```js
const getModelsByManufacturer = (manufacturer) => (arr) => [
  ...new Set(filterByManufacturer(manufacturer)(arr).map(getField('Model'))),
];
```

**`map`** — replaces for-loops that transform items:
```js
// Extract unique charging types from all vehicles
const types = [...new Set(vehicles.map(getField('Charging_Type')).filter(Boolean))];
```

**`reduce`** — replaces for-loops with accumulators:
```js
// Find max in one pass
const getMaxByField = (field) => (arr) =>
  arr.reduce((best, curr) =>
    curr[field] !== null && curr[field] > best[field] ? curr : best, arr[0]);

// Sum + count in one pass (for average)
const getSumByField = (field) => (arr) =>
  arr.reduce((acc, obj) =>
    obj[field] !== null
      ? { sum: acc.sum + obj[field], count: acc.count + 1 }
      : acc,
    { sum: 0, count: 0 });
```

### Code Architecture: 3-Layer Separation

```
analysis_functional.js
│
├── Pure Utility Layer       ← curried arrow functions, no DOM, no side effects
│   (equalsIgnoreCase, getField, filterByField, getMaxByField, getSumByField)
│
├── Partial Applications     ← pre-fixed utilities for common fields
│   (filterByManufacturer, filterByChargingType, getMaxRangeVehicle, ...)
│
├── Pure Operation Functions ← business logic, no DOM access
│   (countVehiclesByManufacturer, getModelsByManufacturer, ...)
│
└── DOM Bridge Functions     ← only layer that reads inputs / writes results
    (displayVehicleCountsByManufacturer, displayModelsByManufacturer, ...)
```

---

## Prolog Implementation

Operation 3 is also implemented in `ev_prolog.pl` using **logic programming**.

Instead of a loop or reduce, vehicle data is declared as ground facts, and the answer is derived through unification and backtracking:

```prolog
% Facts
vehicle('Mini', 'Mini Cooper SE', 594).
vehicle('Mini', 'Mini Aceman',    583).
vehicle('BMW',  'iX3',            600).

% Rule
longest_range_vehicle(Manufacturer, Model, Range) :-
    findall(R-M, vehicle(Manufacturer, M, R), Pairs),
    Pairs \= [],
    max_pair(Pairs, Range-Model).
```

Sample queries and expected output:

```prolog
?- longest_range_vehicle('Mini', Model, Range).
   Model = 'Mini Cooper SE', Range = 594.

?- longest_range_vehicle('BMW', Model, Range).
   Model = 'iX3', Range = 600.

?- longest_range_vehicle('Tesla', Model, Range).
   Model = 'Model S', Range = 652.
```

---

## Comparison: Phase 1 vs Phase 2

| Aspect | Phase 1 (Imperative) | Phase 2 (Functional) |
|--------|---------------------|----------------------|
| Loops | `for` loops throughout | No loops — `filter`/`map`/`reduce` |
| State | Mutable variables (`count`, `maxRange`) | No mutable state in logic layer |
| Code reuse | Repeated loop patterns | Curried utilities composed together |
| Readability | Explicit step-by-step | Declarative — describes *what*, not *how* |
| Prolog | Not used | Operation 3 implemented as logic rules |
