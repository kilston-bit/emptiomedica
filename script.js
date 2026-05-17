const searchButton = document.querySelector("#search-button");
const searchInput = document.querySelector("#product-search");
const statusBadge = document.querySelector("#search-status");
const logoLink = document.querySelector(".logo");

if (searchButton && searchInput && statusBadge) {
  searchButton.addEventListener("click", () => {
    const term = searchInput.value.trim() || "medizinisches Produkt";

    statusBadge.textContent = "Suche aktualisiert";
    searchButton.textContent = "Aktualisiert";
    searchButton.disabled = true;

    window.setTimeout(() => {
      statusBadge.textContent = `3 Treffer für ${term}`;
      searchButton.textContent = "Suchen";
      searchButton.disabled = false;
    }, 700);
  });
}

if (logoLink) {
  const menuSound = new Audio("Sound/matthewvakaliuk73627-mouse-click-290204.mp3");

  const playMenuSound = () => {
    menuSound.volume = 0.25;
    menuSound.currentTime = 0;
    menuSound.play().catch(() => {});
  };

  logoLink.addEventListener("click", playMenuSound);
  logoLink.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      playMenuSound();
    }
  });
}
