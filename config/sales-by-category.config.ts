export type Product = { name: string; m: number; fy: number }; // ₹ Lacs
export type Group = { name: string; products: Product[] };
export type Category = { name: string; groups: Group[] };

/* ════════════════════════════════════════════════════════════════════
   DATA  (₹ Lacs · m = this month, fy = financial year to date)
   Group and category totals are calculated from the products below,
   so you only ever maintain the product numbers.
   Product names follow V-Marc's published range; the figures are
   SAMPLE DATA, replace them with the real numbers.
   ════════════════════════════════════════════════════════════════════ */
export const SALES_DATA: Category[] = [
  {
    name: "Copper",
    groups: [
      {
        name: "HT wires",
        products: [
          { name: "11 kV XLPE cable", m: 28.4, fy: 214 },
          { name: "22 kV XLPE cable", m: 14.6, fy: 110 },
          { name: "33 kV XLPE cable", m: 9.1, fy: 68 },
        ],
      },
      {
        name: "LT wires",
        products: [
          { name: "Single core multistrand (FR)", m: 12.4, fy: 92 },
          { name: "Multicore flexible cable", m: 9.8, fy: 70 },
          { name: "FRLS / HRFR wires", m: 6.2, fy: 46 },
          { name: "e-Beam HFFR wires", m: 3.4, fy: 25 },
          { name: "3 core flat cable", m: 2.5, fy: 15 },
        ],
      },
    ],
  },
  {
    name: "Aluminum",
    groups: [
      {
        name: "HT wires",
        products: [
          { name: "MVCC covered conductor", m: 17.5, fy: 129 },
          { name: "11 kV XLPE cable", m: 13.1, fy: 97 },
          { name: "33 kV XLPE cable", m: 8.3, fy: 60 },
        ],
      },
      {
        name: "LT wires",
        products: [
          { name: "LT XLPE armoured cable", m: 10.2, fy: 75 },
          { name: "LT PVC unarmoured cable", m: 7.4, fy: 53 },
          { name: "Single core aluminium", m: 5.2, fy: 38 },
        ],
      },
    ],
  },
  {
    name: "FMEG",
    groups: [
      {
        name: "Fan",
        products: [
          { name: "Ceiling fan", m: 11.2, fy: 82 },
          { name: "Table fan", m: 3.9, fy: 28 },
          { name: "Exhaust fan", m: 2.5, fy: 18 },
        ],
      },
      {
        name: "Geyser",
        products: [
          { name: "Storage geyser 15 L", m: 4.1, fy: 30 },
          { name: "Storage geyser 25 L", m: 5.7, fy: 41 },
        ],
      },
      {
        name: "Switch boards",
        products: [
          { name: "Modular switches", m: 3.6, fy: 26 },
          { name: "MCB", m: 2.8, fy: 21 },
          { name: "Distribution board", m: 1.0, fy: 7 },
        ],
      },
    ],
  },
];
