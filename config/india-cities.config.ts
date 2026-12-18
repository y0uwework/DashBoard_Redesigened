// Region grouping + cities for every Indian state / UT.
// City tuple = [name, latitude, longitude]  (approximate city-centre coordinates, used for map dots)

export type RegionName = "North" | "South" | "East" | "West" | "Central" | "North-East";

export const REGION_COLORS: Record<RegionName, string> = {
  North: "#6366f1",
  South: "#10b981",
  East: "#f59e0b",
  West: "#ec4899",
  Central: "#06b6d4",
  "North-East": "#8b5cf6",
};

export const REGION_STATES: Record<RegionName, string[]> = {
  North: ["Jammu and Kashmir", "Ladakh", "Himachal Pradesh", "Punjab", "Chandigarh", "Haryana", "Delhi", "Uttarakhand", "Uttar Pradesh", "Rajasthan"],
  South: ["Karnataka", "Kerala", "Tamil Nadu", "Andhra Pradesh", "Telangana", "Puducherry", "Lakshadweep"],
  East: ["West Bengal", "Odisha", "Bihar", "Jharkhand", "Andaman and Nicobar Islands"],
  West: ["Gujarat", "Maharashtra", "Goa", "Dadra and Nagar Haveli and Daman and Diu"],
  Central: ["Madhya Pradesh", "Chhattisgarh"],
  "North-East": ["Assam", "Arunachal Pradesh", "Nagaland", "Manipur", "Mizoram", "Tripura", "Meghalaya", "Sikkim"],
};

export const STATE_REGION: Record<string, RegionName> = Object.fromEntries(
  (Object.entries(REGION_STATES) as [RegionName, string[]][]).flatMap(([r, list]) => list.map((s) => [s, r])),
);

// far-off island groups are ignored when the map auto-zooms to a region
export const ISLAND_STATES = new Set(["Andaman and Nicobar Islands", "Lakshadweep"]);

export type CityTuple = [name: string, lat: number, lng: number];

export const STATE_CITIES: Record<string, CityTuple[]> = {
  // ── North ──
  "Jammu and Kashmir": [["Srinagar", 34.08, 74.8], ["Jammu", 32.73, 74.86], ["Anantnag", 33.73, 75.15], ["Baramulla", 34.21, 74.34]],
  Ladakh: [["Leh", 34.16, 77.58], ["Kargil", 34.56, 76.13]],
  "Himachal Pradesh": [["Shimla", 31.1, 77.17], ["Solan", 30.91, 77.1], ["Mandi", 31.71, 76.93], ["Dharamshala", 32.22, 76.32], ["Kullu", 31.96, 77.11]],
  Punjab: [["Ludhiana", 30.9, 75.86], ["Amritsar", 31.63, 74.87], ["Jalandhar", 31.33, 75.58], ["Patiala", 30.34, 76.39], ["Mohali", 30.7, 76.72], ["Bathinda", 30.21, 74.95]],
  Chandigarh: [["Chandigarh", 30.73, 76.78], ["Manimajra", 30.72, 76.84]],
  Haryana: [["Gurugram", 28.46, 77.03], ["Faridabad", 28.41, 77.31], ["Panipat", 29.39, 76.97], ["Ambala", 30.38, 76.78], ["Hisar", 29.15, 75.72], ["Karnal", 29.69, 76.99]],
  Delhi: [["New Delhi", 28.61, 77.21], ["Dwarka", 28.59, 77.05], ["Rohini", 28.74, 77.12], ["Saket", 28.52, 77.21], ["Karol Bagh", 28.65, 77.19]],
  Uttarakhand: [["Dehradun", 30.32, 78.03], ["Haridwar", 29.95, 78.16], ["Haldwani", 29.22, 79.51], ["Roorkee", 29.85, 77.89]],
  "Uttar Pradesh": [["Lucknow", 26.85, 80.95], ["Noida", 28.54, 77.39], ["Kanpur", 26.45, 80.33], ["Agra", 27.18, 78.01], ["Varanasi", 25.32, 82.97], ["Prayagraj", 25.44, 81.85], ["Meerut", 28.98, 77.71], ["Ghaziabad", 28.67, 77.45]],
  Rajasthan: [["Jaipur", 26.91, 75.79], ["Jodhpur", 26.24, 73.02], ["Udaipur", 24.59, 73.71], ["Kota", 25.21, 75.86], ["Ajmer", 26.45, 74.64], ["Bikaner", 28.02, 73.31]],

  // ── South ──
  Karnataka: [["Bengaluru", 12.97, 77.59], ["Mysuru", 12.3, 76.64], ["Hubballi", 15.36, 75.12], ["Mangaluru", 12.91, 74.86], ["Belagavi", 15.85, 74.5], ["Kalaburagi", 17.33, 76.83]],
  Kerala: [["Kochi", 9.93, 76.27], ["Thiruvananthapuram", 8.52, 76.94], ["Kozhikode", 11.26, 75.78], ["Thrissur", 10.53, 76.21], ["Kollam", 8.89, 76.61]],
  "Tamil Nadu": [["Chennai", 13.08, 80.27], ["Coimbatore", 11.02, 76.96], ["Madurai", 9.93, 78.12], ["Tiruchirappalli", 10.79, 78.7], ["Salem", 11.66, 78.15], ["Tiruppur", 11.11, 77.34]],
  "Andhra Pradesh": [["Visakhapatnam", 17.69, 83.22], ["Vijayawada", 16.51, 80.65], ["Guntur", 16.31, 80.44], ["Tirupati", 13.63, 79.42], ["Nellore", 14.44, 79.99], ["Kurnool", 15.83, 78.04]],
  Telangana: [["Hyderabad", 17.39, 78.49], ["Warangal", 17.97, 79.59], ["Nizamabad", 18.67, 78.09], ["Karimnagar", 18.44, 79.13]],
  Puducherry: [["Puducherry", 11.93, 79.83], ["Karaikal", 10.92, 79.84]],
  Lakshadweep: [["Kavaratti", 10.57, 72.64], ["Agatti", 10.86, 72.18]],

  // ── East ──
  "West Bengal": [["Kolkata", 22.57, 88.36], ["Siliguri", 26.72, 88.43], ["Howrah", 22.59, 88.31], ["Durgapur", 23.55, 87.32], ["Asansol", 23.68, 86.98]],
  Odisha: [["Bhubaneswar", 20.3, 85.82], ["Cuttack", 20.46, 85.88], ["Rourkela", 22.26, 84.85], ["Berhampur", 19.31, 84.79], ["Sambalpur", 21.47, 83.97]],
  Bihar: [["Patna", 25.59, 85.14], ["Gaya", 24.8, 85.0], ["Bhagalpur", 25.24, 86.97], ["Muzaffarpur", 26.12, 85.39], ["Darbhanga", 26.15, 85.9]],
  Jharkhand: [["Ranchi", 23.34, 85.31], ["Jamshedpur", 22.8, 86.2], ["Dhanbad", 23.8, 86.43], ["Bokaro", 23.67, 86.15]],
  "Andaman and Nicobar Islands": [["Port Blair", 11.62, 92.73]],

  // ── West ──
  Maharashtra: [["Mumbai", 19.08, 72.88], ["Pune", 18.52, 73.86], ["Nagpur", 21.15, 79.09], ["Nashik", 20.0, 73.79], ["Thane", 19.22, 72.98], ["Chhatrapati Sambhajinagar", 19.88, 75.34]],
  Gujarat: [["Ahmedabad", 23.02, 72.57], ["Surat", 21.17, 72.83], ["Vadodara", 22.31, 73.18], ["Rajkot", 22.3, 70.8], ["Gandhinagar", 23.22, 72.65], ["Bhavnagar", 21.76, 72.15]],
  Goa: [["Panaji", 15.5, 73.83], ["Margao", 15.27, 73.96], ["Vasco da Gama", 15.4, 73.81], ["Mapusa", 15.59, 73.81]],
  "Dadra and Nagar Haveli and Daman and Diu": [["Silvassa", 20.27, 73.02], ["Daman", 20.4, 72.83], ["Diu", 20.71, 70.99]],

  // ── Central ──
  "Madhya Pradesh": [["Indore", 22.72, 75.86], ["Bhopal", 23.26, 77.41], ["Gwalior", 26.22, 78.18], ["Jabalpur", 23.18, 79.99], ["Ujjain", 23.18, 75.78]],
  Chhattisgarh: [["Raipur", 21.25, 81.63], ["Bilaspur", 22.08, 82.14], ["Bhilai", 21.21, 81.38], ["Korba", 22.36, 82.75], ["Durg", 21.19, 81.28]],

  // ── North-East ──
  Assam: [["Guwahati", 26.14, 91.74], ["Dibrugarh", 27.48, 94.91], ["Silchar", 24.83, 92.78], ["Jorhat", 26.75, 94.2], ["Tezpur", 26.63, 92.8]],
  "Arunachal Pradesh": [["Itanagar", 27.08, 93.61], ["Naharlagun", 27.1, 93.69], ["Pasighat", 28.07, 95.33], ["Tawang", 27.59, 91.86]],
  Nagaland: [["Kohima", 25.67, 94.11], ["Dimapur", 25.91, 93.73]],
  Manipur: [["Imphal", 24.82, 93.94], ["Thoubal", 24.64, 94.01], ["Churachandpur", 24.33, 93.68]],
  Mizoram: [["Aizawl", 23.73, 92.72], ["Lunglei", 22.89, 92.74]],
  Tripura: [["Agartala", 23.83, 91.28], ["Dharmanagar", 24.37, 92.17]],
  Meghalaya: [["Shillong", 25.57, 91.88], ["Tura", 25.51, 90.22]],
  Sikkim: [["Gangtok", 27.33, 88.61], ["Namchi", 27.17, 88.36]],
};
