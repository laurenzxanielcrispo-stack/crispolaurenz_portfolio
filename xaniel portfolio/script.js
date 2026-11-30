
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a navigation link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Please complete all fields.";
        return;
    }

    formMessage.textContent =
        "Thank you, " + name + "! Your message has been checked.";

    contactForm.reset();
});


// =========================
// PERSONAL INFORMATION POPUPS
// =========================

const personalCards = document.querySelectorAll(".personal-card-button");
const personalModals = document.querySelectorAll(".personal-modal");
const closeButtons = document.querySelectorAll(".modal-close");

// Open the corresponding popup when clicking a card

personalCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const modalId = card.getAttribute("data-modal");
        const modal = document.getElementById(modalId);

        if (modal) {
            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
            document.body.classList.add("modal-open");
        }
    });
});

// Close popup using the X button

closeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const modal = button.closest(".personal-modal");

        if (modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
            document.body.classList.remove("modal-open");
        }
    });
});

// Close popup when clicking outside the content

personalModals.forEach(function (modal) {
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
            document.body.classList.remove("modal-open");
        }
    });
});

// Close popup using Escape key

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        personalModals.forEach(function (modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
        });

        document.body.classList.remove("modal-open");
    }
});
