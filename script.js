
// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// CLOSE MENU AFTER CLICKING A LINK

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        // REMOVE ACTIVE CLASS FROM ALL LINKS
        navigationItems.forEach(function (link) {
            link.classList.remove("active");
        });

        // ADD ACTIVE CLASS TO CLICKED LINK
        item.classList.add("active");

        // CLOSE MOBILE NAVIGATION MENU
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});

// BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Website Contact Message");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const mailtoLink =
        "mailto:remigiusjovine9@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

    window.location.href = mailtoLink;

});
// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const subject = encodeURIComponent("Website Contact Message");

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailtoLink =
            "mailto:remigiusjovine9@gmail.com" +
            "?subject=" + subject +
            "&body=" + body;

        window.location.href = mailtoLink;
    });
}
// AUTOMATIC COPYRIGHT YEAR

const copyrightYear = document.getElementById("copyright-year");

copyrightYear.textContent = new Date().getFullYear();
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-heading, .about, .education, .skills, .interests, .projects, .contact"
);

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("reveal", "active");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});
// ACTIVE NAVIGATION ON SCROLL

const pageSections = document.querySelectorAll(
    "#HOME, #ABOUT, #EDUCATION, #SKILLS, #INTERESTS, #PROJECTS, #CONTACT"
);

window.addEventListener("scroll", function () {

    let currentSection = "";

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationItems.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});
// DARK AND LIGHT MODE TOGGLE

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const isLightMode = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode ? "🌙" : "☀";

    themeToggle.setAttribute(
        "aria-label",
        isLightMode ? "Switch to dark mode" : "Switch to light mode"
    );

});