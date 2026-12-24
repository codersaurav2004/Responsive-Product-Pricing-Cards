const monthlyButton = document.querySelector("#monthly-button");
const yearlyButton = document.querySelector("#yearly-button");
const priceElements = document.querySelectorAll(".amount");
const noteElements = document.querySelectorAll("[data-note-monthly]");

function setBillingCycle(cycle) {
  const isYearly = cycle === "yearly";

  priceElements.forEach(price => {
    price.textContent = isYearly ? price.dataset.yearly : price.dataset.monthly;
  });

  noteElements.forEach(note => {
    note.textContent = isYearly ? note.dataset.noteYearly : note.dataset.noteMonthly;
  });

  monthlyButton.classList.toggle("active", !isYearly);
  yearlyButton.classList.toggle("active", isYearly);
  monthlyButton.setAttribute("aria-pressed", String(!isYearly));
  yearlyButton.setAttribute("aria-pressed", String(isYearly));
}

monthlyButton.addEventListener("click", () => setBillingCycle("monthly"));
yearlyButton.addEventListener("click", () => setBillingCycle("yearly"));
