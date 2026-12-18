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
      { name: "HRFR", products: [{ name: "HRFR", m: 4.0, fy: 30 }] },
      { name: "FRLSGH", products: [{ name: "FRLSGH", m: 3.5, fy: 26 }] },
      { name: "FR", products: [{ name: "FR", m: 2.8, fy: 21 }] },
      { name: "VIR", products: [{ name: "VIR", m: 2.1, fy: 16 }] },
      { name: "CTS", products: [{ name: "CTS", m: 1.9, fy: 14 }] },
      { name: "Miscellaneous", products: [] },
    ],
  },
  {
    name: "Aluminium",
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
      { name: "Miscellaneous", products: [] },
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
      {
        name: "PVC Insulation tape",
        products: [{ name: "PVC insulation tape", m: 1.5, fy: 11 }],
      },
      {
        name: "Switch and Accessories",
        products: [{ name: "Switch accessory", m: 1.2, fy: 9 }],
      },
      {
        name: "Switchgears",
        products: [{ name: "Switchgear", m: 2.0, fy: 15 }],
      },
    ],
  },
  { name: "Packing Material", groups: [] },
  { name: "Repair and Maintenance", groups: [] },
  {
    name: "PROJECT",
    groups: [
      { name: "HT wire", products: [{ name: "HT wire", m: 6.0, fy: 45 }] },
      {
        name: "Project Sales",
        products: [
          { name: "Flexi TUF", m: 5.0, fy: 37 },
          { name: "HRFR HT Cable", m: 4.2, fy: 31 },
          { name: "LT cable", m: 3.8, fy: 28 },
          { name: "Ultrasafe", m: 3.1, fy: 23 },
        ],
      },
    ],
  },
  {
    name: "Trade Sales",
    groups: [
      {
        name: "Trade Sales",
        products: [
          { name: "Alluminium", m: 4.5, fy: 34 },
          { name: "Automotive Wire", m: 3.9, fy: 29 },
          { name: "Comnunication Wire", m: 3.2, fy: 24 },
          { name: "Flexi Tuf", m: 2.8, fy: 21 },
          { name: "Housing Wire", m: 2.5, fy: 19 },
          { name: "Multicore", m: 2.1, fy: 16 },
          { name: "Solar Cable", m: 1.9, fy: 14 },
          { name: "Suber Sebil", m: 1.6, fy: 12 },
          { name: "Ultra Safe", m: 1.4, fy: 10 },
        ],
      },
    ],
  },
];
