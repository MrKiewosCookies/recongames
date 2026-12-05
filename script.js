const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// MOBILE MENU

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

// CLOSE MENU WHEN A LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// CLOSE MENU WITH ESCAPE

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

console.log("RECON GAMES WEBSITE INITIALIZED.");
