class PricingCard {
  constructor(config) {
    this.title = config.title || "Basic Plan";
    this.price = config.price || "$9.99";
    this.period = config.period || "/month";
    this.features = config.features || [];
    this.buttonText = config.buttonText || "Start Trial";
    this.popular = config.popular || false;
    this.onButtonClick = config.onButtonClick || this.defaultButtonHandler;
  }

  defaultButtonHandler() {
    console.log(`Selected plan: ${this.title}`);
    alert(`Thank you for choosing ${this.title}! 🎉`);
  }

  createFeaturesList() {
    return this.features
      .map((feature) => {
        const disabledClass = feature.disabled ? "disabled" : "";
        return `<li class="${disabledClass}">${feature.text}</li>`;
      })
      .join("");
  }

  render() {
    const popularClass = this.popular ? "popular" : "";
    const popularBadge = this.popular
      ? '<div class="popular-badge">Most Popular</div>'
      : "";
    const buttonClass = this.popular ? "btn popular" : "btn";

    return `
            <div class="pricing-card ${popularClass}">
                ${popularBadge}
                <div class="card-header">
                    <h2 class="card-title">${this.title}</h2>
                    <div class="card-price">${this.price}</div>
                    <div class="card-period">${this.period}</div>
                </div>
                <ul class="features">
                    ${this.createFeaturesList()}
                </ul>
                <button class="${buttonClass}" onclick="pricingCards.handleButtonClick('${
      this.title
    }')">
                    ${this.buttonText}
                </button>
            </div>
        `;
  }
}

const pricingCards = {
  cards: [],

  init(cardsConfig) {
    this.cards = cardsConfig.map((config) => new PricingCard(config));
    this.renderAll();
    this.addEventListeners();
  },

  renderAll() {
    const grid = document.getElementById("pricingGrid");
    if (grid) {
      grid.innerHTML = this.cards.map((card) => card.render()).join("");
    }
  },

  handleButtonClick(planTitle) {
    const card = this.cards.find((card) => card.title === planTitle);
    if (card && card.onButtonClick) {
      card.onButtonClick();
    }
  },

  addEventListeners() {
    document.addEventListener("keydown", (e) => {
      if (e.code === "Enter" || e.code === "Space") {
        const activeElement = document.activeElement;
        if (activeElement.classList.contains("btn")) {
          e.preventDefault();
          const cardElement = activeElement.closest(".pricing-card");
          const titleElement = cardElement.querySelector(".card-title");
          if (titleElement) {
            this.handleButtonClick(titleElement.textContent);
          }
        }
      }
    });
  },

  addCard(config) {
    const newCard = new PricingCard(config);
    this.cards.push(newCard);
    this.renderAll();
  },

  removeCard(title) {
    this.cards = this.cards.filter((card) => card.title !== title);
    this.renderAll();
  },
};

const pricingData = [
  {
    title: "Basic Plan",
    price: "$9.99",
    period: "/month",
    buttonText: "Start Free Trial",
    features: [
      { text: "1 GB Storage", disabled: false },
      { text: "Basic Support", disabled: false },
      { text: "All Core Features", disabled: false },
      { text: "Advanced Analytics", disabled: true },
      { text: "Priority Support", disabled: true },
    ],
  },
  {
    title: "Pro Plan",
    price: "$19.99",
    period: "/month",
    popular: true,
    buttonText: "Get Started",
    features: [
      { text: "10 GB Storage", disabled: false },
      { text: "Priority Support", disabled: false },
      { text: "All Core Features", disabled: false },
      { text: "Advanced Analytics", disabled: false },
      { text: "API Access", disabled: true },
    ],
  },
  {
    title: "Enterprise",
    price: "$49.99",
    period: "/month",
    buttonText: "Contact Sales",
    features: [
      { text: "Unlimited Storage", disabled: false },
      { text: "24/7 Premium Support", disabled: false },
      { text: "All Core Features", disabled: false },
      { text: "Advanced Analytics", disabled: false },
      { text: "Full API Access", disabled: false },
    ],
  },
];

document.addEventListener("DOMContentLoaded", () => {
  pricingCards.init(pricingData);

  setTimeout(() => {
    pricingCards.addCard({
      title: "Starter Plan",
      price: "Free",
      period: "forever",
      buttonText: "Get Started",
      features: [
        { text: "500 MB Storage", disabled: false },
        { text: "Community Support", disabled: false },
        { text: "Basic Features", disabled: false },
        { text: "Advanced Features", disabled: true },
        { text: "Analytics", disabled: true },
      ],
    });
  }, 3000);
});

console.log(`
🎯 Pricing Cards Component Loaded!

Features:
Fixed layout bugs and CSS errors
Responsive design for all screens
Reusable JavaScript component
Smooth animations and hover effects
Accessible keyboard navigation
Dynamic card management
Modern gradient design

Use pricingCards.addCard(config) to add new cards dynamically!
`);
