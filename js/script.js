
// Get menu button
const menuToggle = document.getElementById('menu-toggle'); // menu button
const navLinks = document.getElementById('nav-links'); // nav links list
if (menuToggle && navLinks) { // if menu and nav exist
  menuToggle.addEventListener('click', () => { // on menu click
    navLinks.classList.toggle('active'); // toggle nav
    menuToggle.setAttribute('aria-expanded', navLinks.classList.contains('active')); // update aria
  });
  menuToggle.addEventListener('keydown', (e) => { // keyboard support
    if (e.key === 'Enter' || e.key === ' ') { // enter or space
      e.preventDefault(); // prevent scroll
      menuToggle.click(); // trigger click
    }
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => { // for each anchor
  link.addEventListener('click', function(e) { // on click
    const target = document.querySelector(this.getAttribute('href')); // get target
    if (target) { // if target exists
      e.preventDefault(); // prevent jump
      target.scrollIntoView({ behavior: 'smooth' }); // smooth scroll
    }
  });
});

// Reveal animation on scroll
function revealOnScroll() { // function for reveal
  const reveals = document.querySelectorAll('.reveal, .card, .gallery-item'); // elements to reveal
  const windowHeight = window.innerHeight; // window height
  reveals.forEach(el => { // for each element
    const top = el.getBoundingClientRect().top; // get top
    if (top < windowHeight - 80) { // if in view
      el.classList.add('active'); // show
    } else {
      el.classList.remove('active'); // hide
    }
  });
}
window.addEventListener('scroll', revealOnScroll); // on scroll
window.addEventListener('load', revealOnScroll); // on load

// Contact form validation
function validateForm(event) { // validate form
  event.preventDefault(); // stop submit
  const name = document.getElementById('name'); // name input
  const email = document.getElementById('email'); // email input
  const message = document.getElementById('message'); // message input
  let valid = true; // valid flag
  if (!name.value.trim()) { // if name empty
    name.focus(); // focus name
    alert('Please enter your name.'); // alert
    valid = false; // not valid
  } else if (!email.value.match(/^[^@]+@[^@]+\.[^@]+$/)) { // if email bad
    email.focus(); // focus email
    alert('Please enter a valid email.'); // alert
    valid = false; // not valid
  } else if (!message.value.trim()) { // if message empty
    message.focus(); // focus message
    alert('Please enter a message.'); // alert
    valid = false; // not valid
  }
  if (valid) { // if valid
    alert('Thank you for your message!'); // thank you
    document.getElementById('contact-form').reset(); // reset form
  }
}

// Gallery lightbox
document.addEventListener('DOMContentLoaded', () => { // on DOM ready
  const galleryImages = document.querySelectorAll('.gallery-item img'); // gallery images
  if (galleryImages.length) { // if images exist
    const lightbox = document.createElement('div'); // create lightbox
    lightbox.id = 'lightbox'; // set id
    lightbox.style.display = 'none'; // hide by default
    lightbox.innerHTML = '<span id="lightbox-close" tabindex="0">&times;</span><img id="lightbox-img" src="" alt="Gallery Image" />'; // markup
    document.body.appendChild(lightbox); // add to body
    const lightboxImg = document.getElementById('lightbox-img'); // get img
    const lightboxClose = document.getElementById('lightbox-close'); // get close btn
    galleryImages.forEach(img => { // for each image
      img.addEventListener('click', () => { // on click
        lightboxImg.src = img.src; // set src
        lightbox.style.display = 'flex'; // show lightbox
        lightboxImg.focus(); // focus img
      });
    });
    lightboxClose.addEventListener('click', () => lightbox.style.display = 'none'); // close on click
    lightboxClose.addEventListener('keydown', (e) => { // close on key
      if (e.key === 'Enter' || e.key === ' ') lightbox.style.display = 'none'; // enter/space
    });
    lightbox.addEventListener('click', (e) => { // close on bg click
      if (e.target === lightbox) lightbox.style.display = 'none'; // only bg
    });
    document.addEventListener('keydown', (e) => { // close on esc
      if (e.key === 'Escape') lightbox.style.display = 'none'; // esc
    });
  }
});

// Add .reveal to all main sections
document.querySelectorAll('main > section').forEach(sec => sec.classList.add('reveal')); // add reveal
