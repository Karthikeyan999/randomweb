const timer = document.querySelector(".timer");

if (timer) {
  const end = new Date();
  end.setHours(end.getHours() + 5);

  const update = () => {
    const now = new Date();
    const diff = Math.max(end - now, 0);
    const hours = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    timer.textContent = `Ends in ${hours}:${mins}:${secs}`;
  };

  update();
  setInterval(update, 1000);
}
