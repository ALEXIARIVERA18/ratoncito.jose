function initializeCart() {
  const addButton = document.querySelector("#producto .product-purchase .primary-action");
  const cartLink = document.querySelector(".cart-link");
  const cartCount = document.querySelector(".cart-count");

  if (!addButton || !cartLink || !cartCount) {
    return;
  }

  const initialCount = Number.parseInt(cartCount.textContent, 10);
  let itemCount = Number.isNaN(initialCount) ? 0 : initialCount;
  const buttonLabel = addButton.textContent.trim();
  const cartNotice = document.createElement("p");

  cartNotice.className = "cart-notice";
  cartNotice.setAttribute("role", "status");
  cartNotice.setAttribute("aria-live", "polite");
  cartNotice.setAttribute("aria-atomic", "true");
  document.body.append(cartNotice);

  let noticeTimeout;
  let feedbackTimeout;

  addButton.addEventListener("click", () => {
    itemCount += 1;
    cartCount.textContent = String(itemCount);
    cartLink.setAttribute("aria-label", getCartLabel(itemCount));
    addButton.textContent = "Añadido a la cesta";
    addButton.classList.add("is-added");
    cartCount.classList.add("is-updated");

    const itemLabel = itemCount === 1 ? "artículo" : "artículos";
    cartNotice.textContent = `Juguete sensorial añadido. ${itemCount} ${itemLabel} en tu cesta.`;
    cartNotice.classList.add("is-visible");

    window.clearTimeout(noticeTimeout);
    window.clearTimeout(feedbackTimeout);
    noticeTimeout = window.setTimeout(() => {
      cartNotice.classList.remove("is-visible");
    }, 3500);
    feedbackTimeout = window.setTimeout(() => {
      addButton.textContent = buttonLabel;
      addButton.classList.remove("is-added");
      cartCount.classList.remove("is-updated");
    }, 1200);
  });
}

function getCartLabel(itemCount) {
  const itemLabel = itemCount === 1 ? "artículo" : "artículos";
  return `Cesta, ${itemCount} ${itemLabel}`;
}

document.addEventListener("DOMContentLoaded", initializeCart, { once: true });