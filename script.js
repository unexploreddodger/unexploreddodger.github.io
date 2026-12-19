// Set the current year in the footer automatically
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile navigation menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Contact Form validation & Google Apps Script submission
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

if (contactForm) {
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      if (formFeedback) {
        formFeedback.textContent = "Please fill in your name, email, and message.";
        formFeedback.className = "form-feedback error";
      }
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      if (formFeedback) {
        formFeedback.textContent = "Please enter a valid email address.";
        formFeedback.className = "form-feedback error";
      }
      return;
    }

    // Disable button and show sending status
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }
    if (formFeedback) {
      formFeedback.textContent = "Sending your message...";
      formFeedback.className = "form-feedback";
    }

    try {
      const formData = new FormData(contactForm);

      await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        mode: "no-cors", // Avoids browser CORS blocking on Apps Script redirects
      });

      if (formFeedback) {
        formFeedback.textContent = "Thank you! Your message has been sent successfully.";
        formFeedback.className = "form-feedback success";
      }
      contactForm.reset();
    } catch (error) {
      if (formFeedback) {
        formFeedback.textContent = "Something went wrong. Please try again later.";
        formFeedback.className = "form-feedback error";
      }
      console.error("Form submission error:", error);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    }
  });
}
