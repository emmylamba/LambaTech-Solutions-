
// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyB-CUPtZNWy4HWe5uThpRcXtveHJBj-iLg",
  authDomain: "lambatech-solutions.firebaseapp.com",
  projectId: "lambatech-solutions",
  storageBucket: "lambatech-solutions.firebasestorage.app",
  messagingSenderId: "1060671999598",
  appId: "1:1060671999598:web:ca6b698efb3904a13b607f",
  measurementId: "G-H1YDEK7RJJ"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  menuBtn.textContent = navLinks.classList.contains("active")
    ? "✕"
    : "☰";
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Welcome message in browser console
console.log("Welcome to LambaTech Solutions!");
console.log("Technology for a better tomorrow.");


const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    const enquiry = {
      name: document.getElementById("customerName").value.trim(),
      email: document.getElementById("customerEmail").value.trim(),
      phone: document.getElementById("customerPhone").value.trim(),
      service: document.getElementById("customerService").value,
      message: document.getElementById("customerMessage").value.trim(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
      await db.collection("enquiries").add(enquiry);

      alert("Thank you! Your enquiry has been submitted successfully.");
      contactForm.reset();

    } catch (error) {
      console.error("Enquiry submission failed:", error);
      alert("Sorry, we couldn't submit your enquiry. Please try again.");
    }

    submitButton.disabled = false;
    submitButton.textContent = "Send Enquiry";
  });
}


// Animate statistics
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const number = entry.target;
      const target = Number(number.dataset.count);
      let current = 0;

      const increment = Math.max(1, Math.ceil(target / 50));

      const timer = setInterval(() => {
        current = Math.min(current + increment, target);
        number.textContent = current;

        if (current >= target) {
          clearInterval(timer);
        }
      }, 30);

      statObserver.unobserve(number);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-count]").forEach(number => {
  statObserver.observe(number);
});
