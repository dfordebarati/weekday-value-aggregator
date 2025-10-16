function solution(D) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const result = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };

  for (const [dateStr, value] of Object.entries(D)) {
    const day = days[new Date(dateStr).getDay()];
    result[day] += value;
  }

  const keys = Object.keys(result);

  for (let i = 0; i < keys.length; i++) {
    const day = keys[i];
    if (result[day] === 0) {
      let prev = (i - 1 + 7) % 7;
      while (result[keys[prev]] === 0) prev = (prev - 1 + 7) % 7;

      let next = (i + 1) % 7;
      while (result[keys[next]] === 0) next = (next + 1) % 7;

      const prevVal = result[keys[prev]];
      const nextVal = result[keys[next]];
      let distance = 1;
      let nextIndex = (i + 1) % 7;

      while (result[keys[nextIndex]] === 0) {
        nextIndex = (nextIndex + 1) % 7;
        distance++;
      }

      const step = (nextVal - prevVal) / (distance + 1);
      result[day] = Math.round(prevVal + step);
    }
  }

  return result;
}

module.exports = { solution };
