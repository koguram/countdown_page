// 30歳の誕生日
const target = new Date("2034-03-03T00:00:00+09:00");

// 誕生日（年齢計算用）
const birthday = { y: 2004, m: 3, d: 3 };

function pad2(n) {
  return String(n).padStart(2, "0");
}

function calcAge(now) {
  let age = now.getFullYear() - birthday.y;
  if (
    now.getMonth() + 1 < birthday.m ||
    (now.getMonth() + 1 === birthday.m &&
      now.getDate() < birthday.d)
  ) {
    age--;
  }
  return age;
}

function tick() {
  const now = new Date();
  const diff = target - now;

  if (diff <= 0) return;

  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = pad2(hours);
  document.getElementById("mins").textContent = pad2(mins);
  document.getElementById("secs").textContent = pad2(secs);

  document.getElementById("age").textContent = calcAge(now);
}

tick();
setInterval(tick, 1000);
