function toggleNav(){
  const nav = document.getElementById('mainNav');
  if(!nav) return;
  nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
}
function fakeSubmit(e){
  e.preventDefault();
  alert('Thanks! Your message has been captured for demo purposes.');
  return false;
}
// Toggle FAQ answer visibility
function toggleFAQ(el) {
  const p = el.querySelector("p");
  p.style.display = p.style.display === "block" ? "none" : "block";
}

// Handle form submission
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("formStatus");

  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // Simulated success message
  status.classList.remove("hidden");
  status.textContent = "Your message has been sent successfully!";

  this.reset();
});
// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.getElementById('mainNav');
  
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function() {
      mainNav.style.display = mainNav.style.display === 'flex' ? 'none' : 'flex';
    });
  }
  
  // Mobile dropdown functionality
  const servicesItem = document.querySelector('.nav-item-with-dropdown');
  if (servicesItem) {
    const servicesLink = servicesItem.querySelector('a');
    
    servicesLink.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        servicesItem.classList.toggle('active');
      }
    });
  }
});