document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const toggleButton = document.getElementById("theme-toggle");

  if (!toggleButton) {
    console.error("Bouton introuvable : vérifie id=\"theme-toggle\" dans index.html.");
    return;
  }

  toggleButton.addEventListener("click", () => {
    const isDarkMode = document.body.classList.toggle("dark");

    toggleButton.textContent = isDarkMode ? "Mode clair" : "Mode sombre";
    toggleButton.setAttribute("aria-pressed", String(isDarkMode));
  });
});