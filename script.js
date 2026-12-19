// Profile URLs used in the visible links and vCard URL fields.
const GITHUB_PROFILE_URL = "https://github.com/PeterGado";
const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/peter-gado";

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

const saveContactButton = document.querySelector(".save-contact");

function escapeVCardText(value) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

saveContactButton.addEventListener("click", () => {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Gado;Peter;;;",
    `FN:${escapeVCardText("Peter Gado")}`,
    `TITLE:${escapeVCardText("Software Engineer")}`,
    "EMAIL;TYPE=INTERNET:peter.favour.gado@gmail.com",
    `URL:${GITHUB_PROFILE_URL}`,
    `URL:${LINKEDIN_PROFILE_URL}`,
    "END:VCARD",
  ];
  const vCard = `${lines.join("\r\n")}\r\n`;
  const vCardBlob = new Blob([vCard], { type: "text/vcard;charset=utf-8" });
  const objectUrl = URL.createObjectURL(vCardBlob);
  const downloadLink = document.createElement("a");

  downloadLink.href = objectUrl;
  downloadLink.download = "peter-gado.vcf";
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
});
