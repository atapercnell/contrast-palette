import { contrastRatio } from "./contrast.mjs";

const foreground = document.querySelector("#foreground");
const background = document.querySelector("#background");
const preview = document.querySelector("#preview");
const ratioOutput = document.querySelector("#ratio");
const pair = document.querySelector("#pair");
const checks = [
  ["aa-normal", 4.5],
  ["aa-large", 3],
  ["aaa-normal", 7],
  ["aaa-large", 4.5],
].map(([id, minimum]) => [document.getElementById(id), minimum]);

function update() {
  const ratio = contrastRatio(foreground.value, background.value);
  preview.style.color = foreground.value;
  preview.style.backgroundColor = background.value;
  ratioOutput.value = ratio.toFixed(2) + ":1";
  pair.textContent = foreground.value + " / " + background.value;

  for (const [result, minimum] of checks) {
    const passes = ratio >= minimum;
    result.textContent = passes ? "Pass" : "Fail";
    result.dataset.pass = passes;
  }
}

foreground.addEventListener("input", update);
background.addEventListener("input", update);
document.querySelector("#swap").addEventListener("click", () => {
  const previousForeground = foreground.value;
  foreground.value = background.value;
  background.value = previousForeground;
  update();
});
update();
