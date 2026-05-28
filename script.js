const slider = document.getElementById("slider");
const price = document.getElementById("price");
const mobilePrice = document.getElementById("mobile-price");
const pageviews = document.getElementById("pageviews");
const billingToggle = document.getElementById("billing-toggle");

const trialBtn = document.getElementById("trial-btn");
const popupOverlay = document.getElementById("popup-overlay");
const closePopup = document.getElementById("close-popup");
const popupViews = document.getElementById("popup-views");
const popupPrice = document.getElementById("popup-price");

const pricingData = [
    {
        views: "10K PAGEVIEWS",
        price: 8
    },
    {
        views: "50K PAGEVIEWS",
        price: 12
    },
    {
        views: "100K PAGEVIEWS",
        price: 16
    },
    {
        views: "500K PAGEVIEWS",
        price: 24
    },
    {
        views: "1M PAGEVIEWS",
        price: 36
    }
];

function updatePricing() {
    const value = slider.value;

    let currentPrice = pricingData[value].price;

    if (billingToggle.checked) {
        currentPrice = currentPrice * 0.75;
    }

    pageviews.textContent = pricingData[value].views;
    price.textContent = `$${currentPrice.toFixed(2)}`;
    mobilePrice.textContent = `$${currentPrice.toFixed(2)}`;

    const percentage = (value / 4) * 100;

    slider.style.background = `
    linear-gradient(
      to right,
      hsl(174, 77%, 80%) 0%,
      hsl(174, 77%, 80%) ${percentage}%,
      hsl(224, 65%, 95%) ${percentage}%,
      hsl(224, 65%, 95%) 100%
    )
  `;
}

function openPopup() {
    const selectedViews = pageviews.textContent;
    const selectedPrice = price.textContent;

    popupViews.textContent = selectedViews;

    if (billingToggle.checked) {
        popupPrice.textContent = `${selectedPrice}/month billed yearly`;
    } else {
        popupPrice.textContent = `${selectedPrice}/month`;
    }

    popupOverlay.classList.add("active");
}

function closePopupBox() {
    popupOverlay.classList.remove("active");
}

slider.addEventListener("input", updatePricing);
billingToggle.addEventListener("change", updatePricing);

trialBtn.addEventListener("click", openPopup);
closePopup.addEventListener("click", closePopupBox);

popupOverlay.addEventListener("click", function (event) {
    if (event.target === popupOverlay) {
        closePopupBox();
    }
});

updatePricing();