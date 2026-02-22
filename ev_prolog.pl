% ============================================================
% ev_prolog.pl
% APLC Assignment — Phase 2: Prolog Implementation
%
% Operation 3: Identify the model with the longest driving
% range for a given manufacturer.
%
% This file demonstrates the LOGIC PROGRAMMING paradigm.
% Unlike the imperative for-loop in Part 1 or the functional
% reduce in Part 2, Prolog expresses the problem as:
%   - Facts: what is true about each vehicle
%   - Rules: how to derive new truths (the Horn clause)
%
% The engine finds the answer through unification and
% backtracking — no explicit loop or accumulator is written.
%
% To run in SWI-Prolog:
%   ?- [ev_prolog].        % consult/load this file
%   ?- longest_range_vehicle('Mini', Model, Range).
% ============================================================

% ============================================================
% FACTS
% vehicle(+Manufacturer, +Model, +Range_km).
%
% A representative sample of vehicles from the dataset,
% grouped by manufacturer. Range values are from the JSON file.
% ============================================================

% --- Mini ---
vehicle('Mini', 'Mini Cooper SE', 594).
vehicle('Mini', 'Mini Aceman',    583).
vehicle('Mini', 'Mini Electric',  573).

% --- BMW ---
vehicle('BMW', 'iX3', 600).
vehicle('BMW', 'iX',  579).
vehicle('BMW', 'iX1', 572).
vehicle('BMW', 'i3',  549).

% --- Audi ---
vehicle('Audi', 'e-tron GT',   596).
vehicle('Audi', 'e-tron',      577).
vehicle('Audi', 'Q4 e-tron',   557).
vehicle('Audi', 'A6 e-tron',   529).

% --- Tesla ---
vehicle('Tesla', 'Model S',          652).
vehicle('Tesla', 'Model 3 Long Range', 614).
vehicle('Tesla', 'Model X',          580).
vehicle('Tesla', 'Model Y',          533).

% --- Hyundai ---
vehicle('Hyundai', 'IONIQ 6',       614).
vehicle('Hyundai', 'IONIQ 5',       481).
vehicle('Hyundai', 'Kona Electric',  484).

% ============================================================
% RULES
% ============================================================

% longest_range_vehicle(+Manufacturer, -Model, -Range)
%
% True when Model is the vehicle from Manufacturer with the
% greatest Range_km value among all matching vehicle/3 facts.
%
% Strategy:
%   1. findall/3 collects all Range-Model pairs for the brand.
%   2. Fail immediately if no vehicles are found.
%   3. max_pair/2 recursively finds the pair with the highest Range.
longest_range_vehicle(Manufacturer, Model, Range) :-
    findall(R-M, vehicle(Manufacturer, M, R), Pairs),
    Pairs \= [],
    max_pair(Pairs, Range-Model).

% max_pair(+Pairs, -Max)
%
% Base case: a list of one pair is its own maximum.
max_pair([H], H).

% Recursive case: compare the head with the best of the tail.
% The if-then-else (->  ;) selects the larger of the two.
max_pair([R-M | Rest], MaxR-MaxM) :-
    max_pair(Rest, BestR-BestM),
    (   R > BestR
    ->  MaxR = R, MaxM = M
    ;   MaxR = BestR, MaxM = BestM
    ).

% ============================================================
% EXAMPLE QUERIES
%
% ?- longest_range_vehicle('Mini', Model, Range).
%    Model = 'Mini Cooper SE', Range = 594.
%
% ?- longest_range_vehicle('BMW', Model, Range).
%    Model = 'iX3', Range = 600.
%
% ?- longest_range_vehicle('Audi', Model, Range).
%    Model = 'e-tron GT', Range = 596.
%
% ?- longest_range_vehicle('Tesla', Model, Range).
%    Model = 'Model S', Range = 652.
%
% ?- longest_range_vehicle('Hyundai', Model, Range).
%    Model = 'IONIQ 6', Range = 614.
%
% % List ALL vehicles for a manufacturer:
% ?- vehicle('Mini', Model, Range).
%    Model = 'Mini Cooper SE', Range = 594 ;
%    Model = 'Mini Aceman',    Range = 583 ;
%    Model = 'Mini Electric',  Range = 573.
%
% % Check if a specific vehicle exists:
% ?- vehicle('BMW', 'iX3', Range).
%    Range = 600.
% ============================================================
