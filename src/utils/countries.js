// dial = country code, len = local number  digits
const LIST = [
  { dial: "+91", name: "India", len: 10 },
  { dial: "+1", name: "USA / Canada", len: 10 },
  { dial: "+44", name: "UK", len: 10 },
  { dial: "+61", name: "Australia", len: 9 },
  { dial: "+971", name: "UAE", len: 9 },
  { dial: "+966", name: "Saudi Arabia", len: 9 },
  { dial: "+92", name: "Pakistan", len: 10 },
  { dial: "+880", name: "Bangladesh", len: 10 },
  { dial: "+977", name: "Nepal", len: 10 },
  { dial: "+94", name: "Sri Lanka", len: 9 },
  { dial: "+65", name: "Singapore", len: 8 },
  { dial: "+49", name: "Germany", len: 10 },
  { dial: "+33", name: "France", len: 9 },
  { dial: "+86", name: "China", len: 11 },
  { dial: "+81", name: "Japan", len: 10 },

  // new
  { dial: "+39", name: "Italy", len: 10 },
  { dial: "+34", name: "Spain", len: 9 },
  { dial: "+7", name: "Russia / Kazakhstan", len: 10 },
  { dial: "+55", name: "Brazil", len: 11 },
  { dial: "+52", name: "Mexico", len: 10 },
  { dial: "+27", name: "South Africa", len: 9 },
  { dial: "+234", name: "Nigeria", len: 10 },
  { dial: "+254", name: "Kenya", len: 9 },
  { dial: "+20", name: "Egypt", len: 10 },
  { dial: "+90", name: "Turkey", len: 10 },
  { dial: "+62", name: "Indonesia", len: 10 },
  { dial: "+60", name: "Malaysia", len: 9 },
  { dial: "+63", name: "Philippines", len: 10 },
  { dial: "+66", name: "Thailand", len: 9 },
  { dial: "+82", name: "South Korea", len: 10 },
  { dial: "+64", name: "New Zealand", len: 9 },
  { dial: "+31", name: "Netherlands", len: 9 },
  { dial: "+41", name: "Switzerland", len: 9 },
  { dial: "+46", name: "Sweden", len: 9 },
  { dial: "+974", name: "Qatar", len: 8 },
  { dial: "+965", name: "Kuwait", len: 8 },
  { dial: "+968", name: "Oman", len: 8 },
  { dial: "+973", name: "Bahrain", len: 8 },
  { dial: "+93", name: "Afghanistan", len: 9 },
  { dial: "+975", name: "Bhutan", len: 8 },
];

// India sabse upar, baaki alphabetical
export const COUNTRIES = [
  ...LIST.filter((c) => c.dial === "+91"),
  ...LIST.filter((c) => c.dial !== "+91").sort((a, b) =>
    a.name.localeCompare(b.name)
  ),
];

const byLongestDial = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length);

// "+919876543210" -> { country, local: "9876543210" }
export function splitPhone(value = "") {
  const v = String(value).trim();
  const country = byLongestDial.find((c) => v.startsWith(c.dial));
  if (!country) return { country: null, local: v.replace(/\D/g, "") };
  return { country, local: v.slice(country.dial.length).replace(/\D/g, "") };
}