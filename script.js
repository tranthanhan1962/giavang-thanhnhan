function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('vi-VN', { hour12: false });
  document.getElementById("clock").textContent = timeString;
}

setInterval(updateClock, 1000);
updateClock();