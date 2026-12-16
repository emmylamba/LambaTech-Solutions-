
// Initialize Firebase safely
const firebaseConfig = {
  apiKey: "YOUR_EXISTING_API_KEY",
  authDomain: "lambatech-solutions.firebaseapp.com",
  projectId: "lambatech-solutions",
  storageBucket: "lambatech-solutions.firebasestorage.app",
  messagingSenderId: "1060671999598",
  appId: "1:1060671999598:web:ca6b698efb3904a13b607f",
  measurementId: "G-H1YDEK7RJJ"
};

let db = null;

try {
  if (typeof firebase !== "undefined") {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    db = firebase.firestore();
  }
} catch (error) {
  console.error("Firebase error:", error);
}

// Mobile navigation
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// Contact form
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!db) {
      alert("Connection unavailable. Please try again later.");
      return;
    }

    const submitBtn = contactForm.querySelector("button[type='submit']");
    const originalText = submitBtn ? submitBtn.textContent : "";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    const enquiry = {
      name: contactForm.name.value.trim(),
      email: contactForm.email.value.trim(),
      phone: contactForm.phone.value.trim(),
      service: contactForm.service.value,
      message: contactForm.message.value.trim(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
      await db.collection("enquiries").add(enquiry);
      alert("Thank you! Your message has been sent.");
      contactForm.reset();
    } catch (error) {
      console.error("Form error:", error);
      alert("Message could not be sent. Please try again.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}

// Footer year
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
