export const professionalStatuses = ["Law student", "Law graduate", "Junior advocate", "Practising advocate", "Other"];

const callbackHours = ["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"];
export const callbackSlots = callbackHours.slice(0, -1).map((hour, index) => `${hour} – ${callbackHours[index + 1]}`);

export const indianMobilePattern = String.raw`(?:\+91[\s\-]?)?[6-9](?:[\s\-]?[0-9]){9}`;

export const trackingKeys = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "gclid", "gbraid", "wbraid", "fbclid", "msclkid", "ttclid",
] as const;

export const trackingValueLimit = 256;
export const attributionUrlLimit = 2048;
