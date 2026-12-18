export const months = [
  "Apr 2026",
  "May 2026",
  "Jun 2026",
  "Jul 2026",
  "Aug 2026",
  "Sep 2026",
  "Oct 2026",
  "Nov 2026",
];

export const thisFY = [
  7055.1, 15245.6, 15150.7, 14715.7, 15813.0, 19008.3, 11079.5, 8956.8,
];

export const lastFY = [
  3286.3, 8372.1, 10071.9, 5575.7, 6443.9, 14241.2, 5113.4, 9080.8,
];

export const deltas = [114.7, 82.1, 50.4, 163.9, 145.4, 33.5, 116.7, -1.4];

export const num = (n: number) =>
  n.toLocaleString("en-IN", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
