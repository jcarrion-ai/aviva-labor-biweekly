// Aviva Labor — Timesheet Exceptions (per-community)
// Pay Period: Sun Nov 15 - Sat Nov 28, 2026 (AOD "Previous Period")
// Source: AOD Daily Operations > Employee Exceptions report (570 employees with at least one exception)
//         + Employee List > Employee Details (employee -> home location join via internal AOD rid; 570/570 joined, 541 community, 934 total community employees)
// Pulled: 2026-12-07 (catch-up run; pays Fri Dec 4)
//
// AOD legend: ELY=Early in  TDY=Tardy  LTE=Late out  UNS=Unscheduled punch  ABS=Absent. "Creep" = ELY + LTE.
// Column map this run: c0=Employee, c1=ELY, c2=TDY, c3=LTE, c4=UNS, c5=ABS, c6=MP, c7=Totals — verified live before extract.
// Sum-check: joined totals (ely 272, tdy 140, lte 619, uns 2093, abs 147) vs. enterprise report totals (275, 146, 629, 2228, 149) — delta is non-community employees (29).
// AOD operator threshold vs. agreed 7-min rule still unconfirmed — treat creep as directional.

window.AVIVA_EXCEPTIONS_PERIOD = { start: "November 15, 2026", end: "November 28, 2026", payDate: "December 4, 2026", days: 14 };

window.AVIVA_EXCEPTIONS_BY_PROPERTY = {
  ABP: { ely:  87, tdy:  22, lte:  201, uns:   50, abs:   8, creep:  288, empWithExc:  56, empWithCreep:  41, totalEmployees: 100, scheduleDataIssue: false,
    top: [
      { id: "2290", ely: 10, tdy:  0, lte: 10, uns:  0, abs:  0 },
      { id: "1043", ely: 10, tdy:  0, lte:  8, uns:  0, abs:  0 },
      { id: "2264", ely:  7, tdy:  0, lte: 10, uns:  0, abs:  0 },
      { id: "1993", ely:  8, tdy:  0, lte:  8, uns:  1, abs:  0 },
      { id: "611", ely:  7, tdy:  1, lte:  6, uns:  0, abs:  0 },
      { id: "588", ely:  4, tdy:  0, lte:  9, uns:  0, abs:  0 },
      { id: "407", ely:  0, tdy:  3, lte: 10, uns:  0, abs:  0 },
      { id: "395", ely:  4, tdy:  1, lte:  6, uns:  0, abs:  0 },
      { id: "2298", ely:  2, tdy:  1, lte:  8, uns:  0, abs:  0 },
      { id: "389", ely:  1, tdy:  0, lte:  9, uns:  0, abs:  0 }
    ]},
  CCH: { ely:   7, tdy:   0, lte:   10, uns:  133, abs:  27, creep:   17, empWithExc:  31, empWithCreep:   3, totalEmployees: 111, scheduleDataIssue: false,
    top: [
      { id: "285", ely:  7, tdy:  0, lte:  8, uns:  1, abs:  0 },
      { id: "485", ely:  0, tdy:  0, lte:  1, uns:  0, abs:  0 },
      { id: "300", ely:  0, tdy:  0, lte:  1, uns:  0, abs:  0 },
      { id: "2395", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "271", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "324", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "320", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "2199", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "2355", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 },
      { id: "313", ely:  0, tdy:  0, lte:  0, uns:  8, abs:  0 }
    ]},
  GLN: { ely:   0, tdy:   1, lte:   12, uns:  150, abs:   9, creep:   12, empWithExc:  28, empWithCreep:   4, totalEmployees: 38, scheduleDataIssue: false,
    top: [
      { id: "1332", ely:  0, tdy:  0, lte:  6, uns:  0, abs:  0 },
      { id: "683", ely:  0, tdy:  0, lte:  3, uns:  1, abs:  0 },
      { id: "2442", ely:  0, tdy:  1, lte:  2, uns:  0, abs:  0 },
      { id: "2579", ely:  0, tdy:  0, lte:  1, uns:  0, abs:  0 },
      { id: "698", ely:  0, tdy:  0, lte:  0, uns: 12, abs:  0 },
      { id: "2194", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 },
      { id: "681", ely:  0, tdy:  0, lte:  0, uns:  8, abs:  0 },
      { id: "2193", ely:  0, tdy:  0, lte:  0, uns:  8, abs:  0 },
      { id: "680", ely:  0, tdy:  0, lte:  0, uns:  8, abs:  0 },
      { id: "2320", ely:  0, tdy:  0, lte:  0, uns:  8, abs:  0 }
    ]},
  AGB: { ely:  37, tdy:   6, lte:   66, uns:   80, abs:  24, creep:  103, empWithExc:  36, empWithCreep:  23, totalEmployees: 44, scheduleDataIssue: false,
    top: [
      { id: "1981", ely:  5, tdy:  0, lte:  4, uns:  0, abs:  0 },
      { id: "1356", ely:  5, tdy:  0, lte:  2, uns:  2, abs:  2 },
      { id: "1408", ely:  5, tdy:  0, lte:  2, uns:  0, abs:  0 },
      { id: "111", ely:  0, tdy:  0, lte:  7, uns:  0, abs:  0 },
      { id: "99", ely:  1, tdy:  0, lte:  5, uns:  2, abs:  2 },
      { id: "87", ely:  0, tdy:  0, lte:  6, uns:  1, abs:  1 },
      { id: "94", ely:  2, tdy:  0, lte:  4, uns:  1, abs:  0 },
      { id: "2282", ely:  0, tdy:  2, lte:  6, uns:  0, abs:  0 },
      { id: "2203", ely:  0, tdy:  0, lte:  6, uns:  0, abs:  0 },
      { id: "80", ely:  5, tdy:  1, lte:  0, uns:  1, abs:  2 }
    ]},
  HIL: { ely:  53, tdy:  16, lte:  130, uns:   63, abs:  11, creep:  183, empWithExc:  57, empWithCreep:  43, totalEmployees: 79, scheduleDataIssue: false,
    top: [
      { id: "2323", ely:  8, tdy:  0, lte:  2, uns:  0, abs:  0 },
      { id: "810", ely:  2, tdy:  0, lte:  7, uns:  0, abs:  1 },
      { id: "2402", ely:  2, tdy:  0, lte:  7, uns:  0, abs:  0 },
      { id: "2098", ely:  6, tdy:  1, lte:  2, uns:  0, abs:  0 },
      { id: "2367", ely:  2, tdy:  0, lte:  6, uns:  0, abs:  0 },
      { id: "2187", ely:  6, tdy:  0, lte:  2, uns:  0, abs:  0 },
      { id: "1401", ely:  5, tdy:  0, lte:  3, uns:  0, abs:  0 },
      { id: "1549", ely:  7, tdy:  0, lte:  0, uns:  2, abs:  0 },
      { id: "1678", ely:  0, tdy:  0, lte:  7, uns:  0, abs:  0 },
      { id: "2429", ely:  0, tdy:  0, lte:  6, uns:  1, abs:  0 }
    ]},
  MAY: { ely:   1, tdy:   6, lte:   17, uns:  252, abs:   4, creep:   18, empWithExc:  44, empWithCreep:   3, totalEmployees: 86, scheduleDataIssue: false,
    top: [
      { id: "340", ely:  0, tdy:  0, lte:  9, uns:  2, abs:  0 },
      { id: "354", ely:  0, tdy:  6, lte:  7, uns:  1, abs:  1 },
      { id: "362", ely:  1, tdy:  0, lte:  1, uns:  5, abs:  0 },
      { id: "2318", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "2435", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "2551", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 },
      { id: "339", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 },
      { id: "343", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 },
      { id: "489", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 },
      { id: "2543", ely:  0, tdy:  0, lte:  0, uns:  8, abs:  0 }
    ]},
  MER: { ely:  11, tdy:  40, lte:   34, uns:  222, abs:  11, creep:   45, empWithExc:  47, empWithCreep:  15, totalEmployees: 55, scheduleDataIssue: false,
    top: [
      { id: "123", ely:  3, tdy:  2, lte:  7, uns:  0, abs:  0 },
      { id: "2140", ely:  2, tdy:  1, lte:  5, uns:  1, abs:  0 },
      { id: "144", ely:  0, tdy:  2, lte:  3, uns:  2, abs:  0 },
      { id: "116", ely:  0, tdy:  3, lte:  3, uns:  1, abs:  1 },
      { id: "2129", ely:  0, tdy:  3, lte:  3, uns:  1, abs:  0 },
      { id: "115", ely:  0, tdy:  3, lte:  3, uns:  1, abs:  0 },
      { id: "119", ely:  1, tdy:  1, lte:  2, uns:  1, abs:  0 },
      { id: "1101", ely:  1, tdy:  0, lte:  1, uns:  4, abs:  6 },
      { id: "414", ely:  0, tdy:  2, lte:  2, uns:  3, abs:  1 },
      { id: "1033", ely:  0, tdy:  2, lte:  2, uns:  2, abs:  0 }
    ]},
  PSL: { ely:   4, tdy:   0, lte:    1, uns:  353, abs:   3, creep:    5, empWithExc:  45, empWithCreep:   2, totalEmployees: 62, scheduleDataIssue: true,
    top: [
      { id: "1814", ely:  4, tdy:  0, lte:  0, uns:  0, abs:  0 },
      { id: "528", ely:  0, tdy:  0, lte:  1, uns:  1, abs:  0 },
      { id: "2090", ely:  0, tdy:  0, lte:  0, uns: 12, abs:  0 },
      { id: "1733", ely:  0, tdy:  0, lte:  0, uns: 12, abs:  0 },
      { id: "2105", ely:  0, tdy:  0, lte:  0, uns: 11, abs:  0 },
      { id: "2277", ely:  0, tdy:  0, lte:  0, uns: 11, abs:  0 },
      { id: "1116", ely:  0, tdy:  0, lte:  0, uns: 11, abs:  0 },
      { id: "1653", ely:  0, tdy:  0, lte:  0, uns: 11, abs:  0 },
      { id: "523", ely:  0, tdy:  0, lte:  0, uns: 11, abs:  0 },
      { id: "1055", ely:  0, tdy:  0, lte:  0, uns: 11, abs:  0 }
    ]},
  RVB: { ely:   0, tdy:   0, lte:    0, uns:  359, abs:   0, creep:    0, empWithExc:  65, empWithCreep:   0, totalEmployees: 86, scheduleDataIssue: true,
    top: [
      { id: "2296", ely:  0, tdy:  0, lte:  0, uns: 11, abs:  0 },
      { id: "675", ely:  0, tdy:  0, lte:  0, uns: 11, abs:  0 },
      { id: "443", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "2570", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "1749", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "462", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "2519", ely:  0, tdy:  0, lte:  0, uns: 10, abs:  0 },
      { id: "2607", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 },
      { id: "1641", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 },
      { id: "1437", ely:  0, tdy:  0, lte:  0, uns:  9, abs:  0 }
    ]},
  VAL: { ely:   9, tdy:   0, lte:   35, uns:   84, abs:   1, creep:   44, empWithExc:  41, empWithCreep:  24, totalEmployees: 78, scheduleDataIssue: false,
    top: [
      { id: "2286", ely:  0, tdy:  0, lte:  4, uns:  0, abs:  0 },
      { id: "708", ely:  3, tdy:  0, lte:  1, uns:  0, abs:  0 },
      { id: "164", ely:  0, tdy:  0, lte:  3, uns:  0, abs:  0 },
      { id: "158", ely:  0, tdy:  0, lte:  3, uns:  0, abs:  0 },
      { id: "156", ely:  1, tdy:  0, lte:  2, uns:  0, abs:  0 },
      { id: "1707", ely:  2, tdy:  0, lte:  1, uns:  0, abs:  0 },
      { id: "1168", ely:  0, tdy:  0, lte:  2, uns:  0, abs:  0 },
      { id: "153", ely:  0, tdy:  0, lte:  2, uns:  0, abs:  0 },
      { id: "2550", ely:  0, tdy:  0, lte:  2, uns:  0, abs:  0 },
      { id: "1270", ely:  0, tdy:  0, lte:  2, uns:  0, abs:  0 }
    ]},
  AWH: { ely:  51, tdy:  45, lte:   91, uns:  313, abs:  45, creep:  142, empWithExc:  71, empWithCreep:  25, totalEmployees: 88, scheduleDataIssue: false,
    top: [
      { id: "250", ely:  9, tdy:  0, lte:  9, uns:  1, abs:  0 },
      { id: "467", ely:  8, tdy:  0, lte:  6, uns:  0, abs:  1 },
      { id: "224", ely:  6, tdy:  0, lte:  6, uns:  0, abs:  6 },
      { id: "221", ely:  0, tdy:  3, lte: 11, uns:  0, abs:  1 },
      { id: "214", ely:  0, tdy:  8, lte:  9, uns:  1, abs:  1 },
      { id: "210", ely:  9, tdy:  0, lte:  0, uns:  0, abs:  0 },
      { id: "223", ely:  0, tdy:  0, lte:  8, uns:  2, abs:  0 },
      { id: "473", ely:  0, tdy:  3, lte:  7, uns:  1, abs:  0 },
      { id: "468", ely:  4, tdy:  0, lte:  3, uns:  0, abs:  0 },
      { id: "472", ely:  0, tdy:  7, lte:  5, uns:  2, abs:  0 }
    ]},
  WDL: { ely:  12, tdy:   4, lte:   22, uns:   34, abs:   4, creep:   34, empWithExc:  20, empWithCreep:  10, totalEmployees: 107, scheduleDataIssue: false,
    top: [
      { id: "492", ely:  0, tdy:  1, lte:  9, uns:  0, abs:  1 },
      { id: "503", ely:  5, tdy:  0, lte:  3, uns:  0, abs:  0 },
      { id: "763", ely:  0, tdy:  2, lte:  6, uns:  0, abs:  0 },
      { id: "2467", ely:  1, tdy:  0, lte:  2, uns:  0, abs:  0 },
      { id: "2364", ely:  2, tdy:  0, lte:  0, uns:  3, abs:  1 },
      { id: "499", ely:  2, tdy:  0, lte:  0, uns:  1, abs:  0 },
      { id: "2195", ely:  1, tdy:  0, lte:  0, uns:  0, abs:  1 },
      { id: "1768", ely:  0, tdy:  0, lte:  1, uns:  0, abs:  0 },
      { id: "1535", ely:  1, tdy:  0, lte:  0, uns:  0, abs:  0 },
      { id: "771", ely:  0, tdy:  0, lte:  1, uns:  0, abs:  0 }
    ]}
};

window.AVIVA_EXCEPTIONS_ENTERPRISE = { ely: 272, tdy: 140, lte: 619, uns: 2093, abs: 147, creep: 891, empWithExc: 541, empWithCreep: 193 };

window.AVIVA_EXCEPTIONS_NOTES = [
  "Top creep this period: Baldwin Park 288, Hills 183, West Hartford 142.",
  "Above the 50% creep-employee threshold: AGB = 23/44 (52%), HIL = 43/79 (54%).",
  "Port St. Lucie creep 5 / UNS 353 and Riverbend creep 0 / UNS 359 — schedules not effectively loaded in AOD; their exception data is not meaningful.",
  "Maybelle Carter (creep 18 / UNS 252) and Glendale (creep 12 / UNS 150) show a partial version of the same signature — confirm schedules.",
  "AOD exception threshold vs. the agreed 7-minute creep rule remains unconfirmed; treat creep counts as directional."
];
