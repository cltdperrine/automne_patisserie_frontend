const MARKET_DAYS = {
  biarritz: 6,
  quintaou: 0,
};

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getNextPickupDates(location, count = 4) {
  const marketDay = MARKET_DAYS[location];
  if (marketDay === undefined) return [];

  const dates = [];
  const date = new Date();
  date.setDate(date.getDate() + 1);

  while (dates.length < count) {
    if (date.getDay() === marketDay) {
      const label = date.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      dates.push({
        value: toISODate(date),
        label: label.charAt(0).toUpperCase() + label.slice(1),
      });
    }
    date.setDate(date.getDate() + 1);
  }

  return dates;
}
