// Mobile menu toggle
const toggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
toggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close menu on link click (mobile)
document.querySelectorAll('#nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === "#") return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Contact form validation & feedback
const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
form.addEventListener('submit',async function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (name && email && message) {
    feedback.textContent = `Thanks ${name}! We'll get back to soon.`;
    feedback.style.color = '#2ecc71';
    form.reset();
  } else {
    feedback.textContent = 'Please fill in all required fields.';
    feedback.style.color = '#e94560';
  }

  const formData = {
    name:name,
    email:email,
    message:message,
  };

  const result = await 
  fetch("https://Garage-website-backend.onrender.com/contact",{

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(formData)
  });

 const data = await response.json();
  alert(data.message);

});