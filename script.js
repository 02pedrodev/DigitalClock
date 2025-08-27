const interval = setInterval(() => {
  const date = new Date();

  const [hour, minutes, seconds] = [
    date.getHours(),
    date.getMinutes(),
    date.getSeconds(),
  ];

  const currentHour = document.getElementById("hour-now");
  currentHour.textContent = format(hour);

  const currentMinute = document.getElementById("minute-now");
  currentMinute.textContent = format(minutes);

  const currentSeconds = document.getElementById("second-now");
  currentSeconds.textContent = format(seconds);
}, 1000);

function format(clock) {
  return clock < 10 ? "0" + clock : clock;
}
