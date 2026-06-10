const form = document.querySelector("#power-form");
const addButton = document.querySelector("#add-device");
const neededWh = document.querySelector("#needed-wh");
const summary = document.querySelector("#result-summary");
const tierTitle = document.querySelector("#tier-title");
const tierCopy = document.querySelector("#tier-copy");
const efficiency = document.querySelector("#efficiency");
const reserve = document.querySelector("#reserve");
const productCards = document.querySelectorAll(".product-card");
const offerLinks = document.querySelectorAll("[data-offer-slot]");

const tiers = [
  {
    max: 500,
    title: "Starter backup",
    copy: "Good for phones, routers, LED lights, and short laptop use."
  },
  {
    max: 900,
    title: "Mid-size apartment backup",
    copy: "A practical fit for Wi-Fi, a laptop, lights, a small fan, or many CPAP overnight plans."
  },
  {
    max: 1600,
    title: "Extended outage backup",
    copy: "Better for longer outages, refrigeration needs, and multiple essentials running together."
  },
  {
    max: Infinity,
    title: "High-capacity backup",
    copy: "Consider a large power station, extra battery, or solar bundle if you need multi-day coverage."
  }
];

function getSelectedDevices() {
  return [...form.querySelectorAll("input[type='checkbox']:checked")].map((input) => ({
    name: input.dataset.name,
    watts: Number(input.dataset.watts),
    hours: Number(input.dataset.hours)
  }));
}

function formatNumber(value) {
  return Math.round(value).toLocaleString("en-US");
}

function updateCalculator() {
  const devices = getSelectedDevices();
  const rawWh = devices.reduce((total, device) => total + device.watts * device.hours, 0);
  const adjustedWh = rawWh === 0 ? 0 : rawWh / Number(efficiency.value) * Number(reserve.value);
  const roundedWh = Math.ceil(adjustedWh / 10) * 10;
  const tier = tiers.find((item) => roundedWh <= item.max);

  neededWh.textContent = formatNumber(roundedWh);
  tierTitle.textContent = tier.title;
  tierCopy.textContent = tier.copy;

  if (devices.length === 0) {
    summary.textContent = "Select devices to calculate your recommended capacity.";
  } else {
    const names = devices.map((device) => device.name).join(", ");
    summary.textContent = `For ${names}, plan around ${formatNumber(roundedWh)} watt-hours after efficiency loss and reserve margin.`;
  }

  productCards.forEach((card) => {
    const min = Number(card.dataset.min);
    const max = Number(card.dataset.max);
    const isMatch = roundedWh >= min && roundedWh <= max;
    card.classList.toggle("featured", isMatch);
  });
}

function addCustomDevice() {
  const name = document.querySelector("#custom-name").value.trim() || "Custom device";
  const watts = Math.max(1, Number(document.querySelector("#custom-watts").value));
  const hours = Math.max(1, Number(document.querySelector("#custom-hours").value));
  const id = `custom-${Date.now()}`;
  const label = document.createElement("label");

  label.className = "device-row";
  label.innerHTML = `
    <input id="${id}" type="checkbox" data-name="${name.replace(/"/g, "&quot;")}" data-watts="${watts}" data-hours="${hours}" checked>
    <span class="device-main">${name}</span>
    <span class="device-meta">${watts}W x ${hours}h</span>
  `;

  form.append(label);
  updateCalculator();
}

function applyAffiliateOffers() {
  const offers = window.affiliateOffers || {};

  offerLinks.forEach((link) => {
    const offer = offers[link.dataset.offerSlot];
    const hasApprovedOffer = offer && offer.active && offer.url;

    if (!hasApprovedOffer) {
      link.textContent = offer && offer.cta ? offer.cta : "Offer pending approval";
      link.setAttribute("href", "/pages/affiliate-disclosure.html");
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-disabled");
      return;
    }

    link.textContent = offer.cta || `View ${offer.merchant || "approved"} offer`;
    link.setAttribute("href", offer.url);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "nofollow sponsored noopener");
    link.setAttribute("aria-disabled", "false");
    link.classList.remove("is-disabled");
  });
}

form.addEventListener("change", updateCalculator);
efficiency.addEventListener("change", updateCalculator);
reserve.addEventListener("change", updateCalculator);
addButton.addEventListener("click", addCustomDevice);
applyAffiliateOffers();
updateCalculator();
