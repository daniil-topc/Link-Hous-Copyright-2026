document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".cotalog_links");
  const productCards = document.querySelectorAll(".card-art");
  const cartIcon = document.querySelector(".card__koshik");
  const cartButtons = document.querySelectorAll(".btn-card button");
  const heroButton = document.querySelector(".hero__btn");

  let cartCount = 0;
  let cartBadge = null;

  if (cartIcon) {
    const cartWrap = document.createElement("span");
    cartWrap.className = "cart-wrap";

    cartBadge = document.createElement("span");
    cartBadge.className = "cart-count";
    cartBadge.textContent = "0";

    cartIcon.before(cartWrap);
    cartWrap.append(cartIcon, cartBadge);
  }

  const updateCart = () => {
    if (!cartBadge) return;

    cartBadge.textContent = String(cartCount);
    cartBadge.classList.toggle("is-visible", cartCount > 0);
  };

  const showCountry = (country) => {
    productCards.forEach((card) => {
      card.classList.toggle("is-hidden", card.dataset.country !== country);
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const country = button.dataset.country;

      filterButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      showCountry(country);
    });
  });

  cartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("is-added")) return;

      cartCount += 1;
      button.classList.add("is-added");
      button.textContent = "В корзине";
      updateCart();
    });
  });

  heroButton?.addEventListener("click", (event) => {
    const catalog = document.querySelector(heroButton.getAttribute("href"));

    if (!catalog) return;

    event.preventDefault();
    catalog.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const activeFilter = document.querySelector(".cotalog_links.is-active");
  if (activeFilter) {
    showCountry(activeFilter.dataset.country);
  }
});
