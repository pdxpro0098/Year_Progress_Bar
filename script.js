const NOW = new Date();
const year = NOW.getFullYear();
const PERCENTAGE = document.getElementById("percentage");
const YEAR = (document.getElementById("year").innerText = year);
const BAR = document.getElementById("pBar");

const getYearDurationMs = () => {
  return new Date(year + 1, 0, 1).getTime() - new Date(year, 0, 1).getTime();
};

const msPassed = NOW.getTime() - new Date(year, 0, 1).getTime();

const percentage = (msPassed / getYearDurationMs()) * 100;

PERCENTAGE.innerText = percentage.toFixed(6);
BAR.value = percentage;
