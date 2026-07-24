const rangeInput = document.getElementById("range-input");
const score = document.getElementById("score");


function updateRangeProgress() {
  const range = rangeInput.max - rangeInput.min;
  const progress = ((rangeInput.value - rangeInput.min) / range) * 100;

  // la property "--progress" se puede utilizar en el CSS
  rangeInput.style.setProperty("--progress", `${progress}%`);
  score.textContent = rangeInput.value;
}

rangeInput.addEventListener("input", updateRangeProgress);
updateRangeProgress();
