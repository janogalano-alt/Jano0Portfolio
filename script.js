
// Navigation Menu Function
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("active");
}

// Close menu after clicking a link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks")
            .classList.remove("active");
    });
});

// Automatically display current year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = contactForm.elements["name"].value;
    const email = contactForm.elements["email"].value;
    const message = contactForm.elements["message"].value;

    alert(
        "Thank you, " + name +
        "! Your message has been entered successfully."
    );

    contactForm.reset();

});
