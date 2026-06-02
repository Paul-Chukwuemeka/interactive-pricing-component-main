const values = ["10K", "50K", "100K", "500k", "1M"];
const prices = ["8.00", "12.00", "16.00", "24.00", "36.00"];
const dicsountPrices = ["6.00", "8.00", "12.00", "18.00", "25.00"];

const range = document.querySelector("input");
const views = document.querySelector(".view-count");
const cost = document.querySelector(".cost");
const button = document.querySelector("button");
const time = document.querySelector(".duration")

let duration = false;

function updateinfo() {
  views.textContent = values[range.value];
  cost.textContent = duration
    ? (Number(dicsountPrices[range.value]) * 12).toFixed(2)
    : prices[range.value]; // ternary : if duration is true
  // cost.textContent is(?)  the first value else(:) the second value

  if (duration) {
    button.classList.add("active");
    time.textContent = "/year"

  } else {
    button.classList.remove("active");
    time.textContent = "/month"

  }
}

range.addEventListener("input", updateinfo);

button.addEventListener("click", () => {
  duration = !duration;
  updateinfo();
});
