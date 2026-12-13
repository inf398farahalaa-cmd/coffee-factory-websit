// 1. Mobile Navigation Toggle
const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("nav-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

// 2. Contact Form Validation (runs only on contact.html)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = document.getElementById("name").value.trim();
    const emailValue = document.getElementById("email").value.trim();
    const subjectValue = document.getElementById("subject").value.trim();
    const messageValue = document.getElementById("message").value.trim();

    // Basic email format pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameValue || !emailValue || !subjectValue || !messageValue) {
      formStatus.textContent = "Please fill in all required fields.";
      formStatus.className = "form-status error";
      return;
    }

    if (!emailPattern.test(emailValue)) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.className = "form-status error";
      return;
    }

    if (messageValue.length < 10) {
      formStatus.textContent = "Your message should be at least 10 characters long.";
      formStatus.className = "form-status error";
      return;
    }

    formStatus.textContent = "Thank you, " + nameValue + "! Your message has been received.";
    formStatus.className = "form-status success";
    contactForm.reset();
  });
}
