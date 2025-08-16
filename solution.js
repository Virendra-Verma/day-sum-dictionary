function solution(D) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let result = {};

  // Step 1: Initialize result dictionary with 0
  days.forEach(d => result[d] = 0);

  // Step 2: Fill dictionary with sums from input
  for (let dateStr in D) {
    const date = new Date(dateStr);
    if (isNaN(date)) continue; // skip invalid dates

    const dayIndex = (date.getDay() + 6) % 7; // convert JS: Sun=0 → Mon=0
    const dayName = days[dayIndex];
    result[dayName] += D[dateStr];
  }

  // Step 3: Fill missing days with mean of prev + next
  for (let i = 0; i < days.length; i++) {
    if (result[days[i]] === 0) {
      let prev = i - 1, next = i + 1;

      while (prev >= 0 && result[days[prev]] === 0) prev--;
      while (next < 7 && result[days[next]] === 0) next++;

      if (prev >= 0 && next < 7) {
        result[days[i]] = Math.floor((result[days[prev]] + result[days[next]]) / 2);
      }
    }
  }

  return result;
}

module.exports = solution;
