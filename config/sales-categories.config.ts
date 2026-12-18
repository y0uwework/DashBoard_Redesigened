export type Group = {
  name: string;
  m: string;
  fy: string;
  items: [string, string, string][];
};

export type Category = {
  name: string;
  m: string;
  fy: string;
  groups: Group[];
};

export const categories: Category[] = [
  {
    name: "Aluminium",
    m: "9.20",
    fy: "631.74",
    groups: [
      {
        name: "HT CABLE",
        m: "0.00",
        fy: "580.97",
        items: [
          ["HT CABLE", "0.00", "239.06"],
          ["MVCC", "0.00", "341.91"],
        ],
      },
      {
        name: "Miscellaneous",
        m: "9.20",
        fy: "50.77",
        items: [["Miscellaneous", "9.20", "50.77"]],
      },
    ],
  },
  { name: "Copper", m: "0.14", fy: "2,948.52", groups: [] },
  { name: "FMEG Sale", m: "46.77", fy: "616.88", groups: [] },
  { name: "Miscellaneous", m: "0.00", fy: "0.22", groups: [] },
  { name: "Packing Material", m: "0.21", fy: "0.21", groups: [] },
  { name: "Project", m: "0.00", fy: "15.40", groups: [] },
  { name: "Project Sale", m: "6,663.09", fy: "85,555.92", groups: [] },
  { name: "Repair & Maintenance", m: "0.04", fy: "0.04", groups: [] },
];
