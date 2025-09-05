<script>
  let startTime = 0;
  let elapsedTime = 0;
  let intervalId;
  let running = false;
  const display = document.getElementById("display");
  const startPauseBtn = document.getElementById("startPauseBtn");
  const resetBtn = document.getElementById("resetBtn");
  const lapBtn = document.getElementById("lapBtn");
  const laps = document.getElementById("laps");

  function updateTime() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let ms = Math.floor((elapsedTime % 1000) / 10);
    let s = Math.floor((elapsedTime / 1000) % 60);
    let m = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let h = Math.floor((elapsedTime / (1000 * 60 * 60)));

    display.textContent =
      `${h.toString().padStart(2,"0")}:${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}.${ms.toString().padStart(2,"0")}`;
  }

  startPauseBtn.addEventListener("click", () => {
    if (!running) {
      startTime = Date.now() - elapsedTime;
      intervalId = setInterval(updateTime, 10);
      running = true;
      startPauseBtn.textContent = "Pause";
      startPauseBtn.className = "pause";
    } else {
      clearInterval(intervalId);
      running = false;
      startPauseBtn.textContent = "Start";
      startPauseBtn.className = "start";
    }
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    running = false;
    elapsedTime = 0;
    display.textContent = "00:00:00.00";
    laps.innerHTML = "";
    startPauseBtn.textContent = "Start";
    startPauseBtn.className = "start";
  });

  lapBtn.addEventListener("click", () => {
    if (running) {
      const li = document.createElement("li");
      li.textContent = display.textContent;
      laps.appendChild(li);
    }
  });
</script>
