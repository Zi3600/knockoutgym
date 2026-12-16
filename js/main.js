/* ============================================================
   KNOCKOUT STRIKING GYM — gedeelde instellingen
   TODO: vul het echte WhatsApp-nummer van de gym in (landcode, zonder + of 0).
   Voorbeeld België: "32470123456"
   ============================================================ */
const WA_NUMBER = "32486892322"; // 0486 89 23 22

const WA_TEXTS = {
  default: "Hallo Knockout Striking Gym! Ik heb een vraag.",
  reserveren: "Hallo! Ik wil graag een proefles reserveren.",
  tarieven: "Hallo! Ik heb een vraag over de tarieven en het lidmaatschap.",
  contact: "Hallo! Ik wil graag meer info over de gym.",
  mma: "Hallo! Ik wil graag een MMA-les reserveren.",
  boksen: "Hallo! Ik wil graag een bokstraining reserveren.",
  kickboksen: "Hallo! Ik wil graag een kickboks-les (volwassenen) reserveren.",
  kids: "Hallo! Ik wil mijn kind (6-11 jaar) graag laten proefdraaien bij kickboks.",
};

document.querySelectorAll("[data-wa]").forEach((a) => {
  const text = WA_TEXTS[a.dataset.wa] || WA_TEXTS.default;
  const base = WA_NUMBER ? `https://wa.me/${WA_NUMBER}` : "https://wa.me/";
  a.href = `${base}?text=${encodeURIComponent(text)}`;
  a.target = "_blank";
  a.rel = "noopener";
});

// mobiel menu
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
if (burger) {
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  });
}

// reveal on scroll
const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
  { threshold: 0.12 }
);
document.querySelectorAll(".rv").forEach((el) => io.observe(el));

// hero video: toon enkel als het bestand echt laadt, anders blijft de foto
const hv = document.querySelector("video.bg");
if (hv) {
  hv.addEventListener("error", () => hv.remove(), true);
  hv.querySelector("source")?.addEventListener("error", () => hv.remove());
}

// reserveren: pas bij klikken op verzenden opent WhatsApp, met ingevulde gegevens
const bf = document.getElementById("bookform");
if (bf) {
  bf.addEventListener("submit", (e) => {
    e.preventDefault();
    const les = document.getElementById("bk-class").value;
    const naam = document.getElementById("bk-name").value.trim();
    const note = document.getElementById("bk-note").value.trim();
    let t = `Hallo! Ik wil graag reserveren voor: ${les}.`;
    if (naam) t += ` Mijn naam is ${naam}.`;
    if (note) t += ` ${note}`;
    const base = WA_NUMBER ? `https://wa.me/${WA_NUMBER}` : "https://wa.me/";
    window.open(`${base}?text=${encodeURIComponent(t)}`, "_blank", "noopener");
  });
}

// foto verbergen zodra de video echt speelt (anders zou ze erdoor schemeren)
if (hv) hv.addEventListener("playing", () => hv.closest(".hero").classList.add("has-video"));
