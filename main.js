// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("site-nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "Close" : "Menu";
};
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

// Letter garland: each heart shows one litter, as listed on the cattery's homepage.
const litters = {
  R: ["Litter R 🧡 · born Oct 31, 2025", "<b>Prima + Misha</b>. Raphael, Rory, Richie and Rhodos all went home in Washington."],
  S: ["Litter S 🩷 · born Feb 5, 2026", "<b>Dara + Barney</b>. Saphir went to Puerto Rico and Slark to a Washington home. Siren and Solara stayed with us."],
  T: ["Litter T 💜 · born Feb 11, 2026", "<b>Cassiopeia + Barney</b>. Terra went to California; Tiana and Titan went home in Washington."],
  U: ["Litter U 🤍 · born Mar 2, 2026", "<b>Ariel + Misha</b>. Uma went to California and Umeko to New Jersey."],
  V: ["Litter V ❤️ · born Apr 19, 2026", "<b>Ellie + Barney</b>. Viviana and Velora went home in Washington."],
  W: ["Litter W 💛 · born Apr 28, 2026", "<b>Prima + Darth</b>. Widar went to Canada; Wynna, Willow and Weland went home in Washington."],
  X: ["Litter X 💚 · born Jun 16, 2026", "<b>Ariel + Misha</b>. Xerxes went to Florida and Xenon went home in Washington."],
};
const label = document.getElementById("lc-label");
const body = document.getElementById("lc-body");
const nextHTML = [label.textContent, body.innerHTML];
const tags = document.querySelectorAll(".tag");
tags.forEach((tag) => tag.addEventListener("click", () => {
  tags.forEach((t) => t.setAttribute("aria-pressed", t === tag));
  const [l, b] = litters[tag.dataset.l] || nextHTML;
  const color = tag.style.getPropertyValue('--c');
  label.closest('.letter-card').style.setProperty('--thread', color === '#ffffff' ? '#e3ddcf' : color);
  label.textContent = l;
  body.innerHTML = b;
}));

// Card links and breed buttons carry the choice into the waitlist note
const litterField = document.getElementById("litter-field");
document.querySelectorAll("[data-litter]").forEach((a) => a.addEventListener("click", () => {
  litterField.value = a.dataset.litter;
}));
document.querySelectorAll("[data-breed]").forEach((b) => b.addEventListener("click", () => {
  document.querySelector(`input[name="breed"][value="${b.dataset.breed}"]`).checked = true;
  b.classList.add("is-picked");
  document.getElementById("waitlist").scrollIntoView();
}));

// Concept only: the form never sends anything.
const form = document.getElementById("wl-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.querySelector(".form-status").innerHTML =
    'This is a concept, so nothing was sent. To reach Magical Pandora today, email <a href="mailto:magicalpandoracats@gmail.com">magicalpandoracats@gmail.com</a>.';
});
