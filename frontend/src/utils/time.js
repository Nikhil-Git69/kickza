export const to12h = (t) => {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
};


export const todayNepal = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kathmandu" });

