// Filterfunktion Mithilfe von KI
document.addEventListener("DOMContentLoaded", () => { 
    const checkboxes = document.querySelectorAll(".filter input[type='checkbox']");
    const projects = document.querySelectorAll(".galleryprojects figure");

    function filterProjects() {
        // Alle angehakten Kategorien sammeln
        const active = [...checkboxes]
            .filter(cb => cb.checked)
            .map(cb => cb.value);

        projects.forEach(project => {
            const categories = project.dataset.category.split(" ");

            // Nichts angehakt = alles zeigen, sonst nur passende
            const show = active.length === 0 ||
                         active.some(cat => categories.includes(cat));

            project.classList.toggle("hidden", !show);
        });
    }

    checkboxes.forEach(cb => cb.addEventListener("change", filterProjects));
});







/* Bewegende Bildergallerie mit KI */


const filmRows = document.querySelectorAll(".film-row");

filmRows.forEach((row) => {
  const track = row.querySelector(".film-track");
  const speed = row.getAttribute("data-speed") || 35;

  track.style.setProperty("--duration", `${speed}s`);

  const frames = Array.from(track.children);
  frames.forEach((frame) => {
    const clone = frame.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });
});


// Menü-Button für kleine Bildschirme
const menuButton = document.querySelector("#menu-button");
const menu = document.querySelector("#menu");

menuButton.addEventListener("click", () => {
    const open = menu.classList.toggle("hidden") === false;
    menu.classList.toggle("flex", open);
    menuButton.setAttribute("aria-expanded", open);
});


// Header auf dem Handy: beim Runterscrollen ausblenden, beim Raufscrollen zeigen
// (die Klassen dazu beginnen mit max-md:, am Computer ändert sich also nichts)
const header = document.querySelector("header");
let lastY = window.scrollY;

window.addEventListener("scroll", () => {
    const y = Math.max(window.scrollY, 0);
    const menuOpen = menuButton.getAttribute("aria-expanded") === "true";

    // Nicht mehr ganz oben: grüner Hintergrund, damit man Logo und Menü gut sieht
    header.toggleAttribute("data-scrolled", y > 10);

    if (menuOpen || y <= header.offsetHeight) {
        header.removeAttribute("data-hidden");
    } else if (y > lastY + 5) {
        header.setAttribute("data-hidden", "");
    } else if (y < lastY - 5) {
        header.removeAttribute("data-hidden");
    } else {
        return;   // zu kleine Bewegung: lastY behalten und weiter sammeln
    }
    lastY = y;
}, { passive: true });


// Slider auf der Startseite (nur auf dem Handy sichtbar)
const slider = document.querySelector("#slider");

if (slider) {
    function slide(step) {
        const count = slider.children.length;
        const current = Math.round(slider.scrollLeft / slider.clientWidth);
        const next = (current + step + count) % count;   // am Ende wieder von vorne
        slider.scrollTo({ left: next * slider.clientWidth, behavior: "smooth" });
    }

    document.querySelector("#slider-prev").addEventListener("click", () => slide(-1));
    document.querySelector("#slider-next").addEventListener("click", () => slide(1));
}


// Kontaktformular: öffnet das E-Mail-Programm mit ausgefüllter Nachricht
const form = document.querySelector("#contact-form");

if (form) {
    form.addEventListener("submit", event => {
        event.preventDefault();
        const data = new FormData(form);
        const subject = `Nachricht von ${data.get("firstname")} ${data.get("lastname")}`;
        const body = `${data.get("message")}

E-Mail: ${data.get("email")}`;
        window.location.href = `mailto:mateostiep@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
}