function isPastConcert(date, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const year = Number(parts.find(part => part.type === "year").value);
  const month = Number(parts.find(part => part.type === "month").value);
  const day = Number(parts.find(part => part.type === "day").value);
  const today = year * 10000 + month * 100 + day;
  const concertDay = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  return concertDay < today;
}

module.exports = { isPastConcert };
