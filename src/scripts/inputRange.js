export function applyInputRangeStyle() {
  const inputRange = document.querySelector("#price-range");

  const updateTrackBackground = () => {
    const currentInputValue = inputRange.value;
    const runnableTrackProgress = (currentInputValue / inputRange.max) * 100;

    inputRange.style.background = `linear-gradient(to right, var(--brand-1) ${runnableTrackProgress}%, var(--gray-5) ${runnableTrackProgress}%)`;
  };

  inputRange.addEventListener("input", updateTrackBackground);
  updateTrackBackground();
}
