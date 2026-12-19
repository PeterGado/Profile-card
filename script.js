const themeButton = document.querySelector(".theme-toggle");
const themeIcon = themeButton.querySelector("span");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function getActiveTheme() {
  return document.documentElement.dataset.theme || (systemTheme.matches ? "dark" : "light");
}

function updateThemeButton() {
  const nextTheme = getActiveTheme() === "dark" ? "light" : "dark";
  const label = `Switch to ${nextTheme} mode`;
  themeButton.setAttribute("aria-label", label);
  themeButton.title = label;
  themeIcon.textContent = nextTheme === "dark" ? "☾" : "☀";
}

themeButton.addEventListener("click", () => {
  const nextTheme = getActiveTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  try {
    localStorage.setItem("profile-card-theme", nextTheme);
  } catch {
    // The selected theme still applies for this visit when storage is unavailable.
  }
  updateThemeButton();
});

systemTheme.addEventListener("change", () => {
  if (!document.documentElement.dataset.theme) updateThemeButton();
});

updateThemeButton();
