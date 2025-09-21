// Responsive mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if(menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}
// Form validation for contact page
function validateForm(event) {
  event.preventDefault();
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  let valid = true;
  if (!name.value.trim()) {
    alert('Please enter your name.');
    valid = false;
  }
  if (!email.value.match(/^[^@]+@[^@]+\.[^@]+$/)) {
    alert('Please enter a valid email.');
    valid = false;
  }
  if (!message.value.trim()) {
    alert('Please enter a message.');
    valid = false;
  }
  if (valid) {
    alert('Thank you for your message!');
    // Optionally, send data via AJAX here
    document.getElementById('contact-form').reset();
  }
}
// Optional: Gallery lightbox/slider functionality can be added here
