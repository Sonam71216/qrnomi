export const isValidEmail = (value = "") => {
  const email = value.trim();
  if (!email || email.length > 254 || /\s/.test(email)) return false;

  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;

  if (!local || local.length > 64) return false;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return false;
  if (!/^[A-Za-z0-9._%+-]+$/.test(local)) return false;

  const labels = domain.split(".");
  if (labels.length < 2) return false;
  const labelOk = /^[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?$/;
  if (!labels.every((l) => labelOk.test(l))) return false;

  return /^[A-Za-z]{2,}$/.test(labels[labels.length - 1]);
};

const TYPO_DOMAINS = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.in": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "hotmial.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outlook.con": "outlook.com",
};

export const emailSuggestion = (value = "") => {
  const [local, domain] = value.trim().split("@");
  const fix = domain && TYPO_DOMAINS[domain.toLowerCase()];
  return fix ? `${local}@${fix}` : "";
};