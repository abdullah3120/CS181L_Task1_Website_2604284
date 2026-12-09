// 1. Theme switch
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeBtn.textContent = dark ? "Switch to Light Mode" : "Switch to Dark Mode";
});

// 2. Show/hide phishing warning signs
const phishBtn = document.getElementById("phishBtn");
const phishList = document.getElementById("phishList");
phishBtn.addEventListener("click", function () {
  phishList.hidden = !phishList.hidden;
  phishBtn.textContent = phishList.hidden ? "Show warning signs" : "Hide warning signs";
});

// 3. Text-changing daily tip
const tips = [
  "Enable two-factor authentication on every important account.",
  "Never click links in unexpected emails or messages.",
  "Keep your operating system and apps updated.",
  "Use a password manager to create unique passwords.",
  "Back up important files regularly.",
  "Log out of shared computers when you finish."
];
let tipIndex = -1;
document.getElementById("tipBtn").addEventListener("click", function () {
  let next;
  do { next = Math.floor(Math.random() * tips.length); } while (next === tipIndex);
  tipIndex = next;
  document.getElementById("tipText").textContent = tips[next];
});
