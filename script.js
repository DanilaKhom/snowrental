document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Snow Particles Canvas ---
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = canvas.offsetWidth;
  let height = canvas.height = canvas.offsetHeight;
  
  window.addEventListener('resize', () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });
  
  const numFlakes = 75;
  const flakes = [];
  
  for (let i = 0; i < numFlakes; i++) {
    flakes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3 + 1,
      d: Math.random() * numFlakes,
      speedX: Math.random() * 1 - 0.5,
      speedY: Math.random() * 1.5 + 0.5
    });
  }
  
  function drawFlakes() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.beginPath();
    
    for (let i = 0; i < numFlakes; i++) {
      const f = flakes[i];
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
      
      // Update coordinates
      f.x += f.speedX;
      f.y += f.speedY;
      
      // Reset flake if it goes off screen
      if (f.y > height || f.x > width || f.x < 0) {
        flakes[i] = {
          x: Math.random() * width,
          y: -10,
          r: f.r,
          d: f.d,
          speedX: Math.random() * 1 - 0.5,
          speedY: Math.random() * 1.5 + 0.5
        };
      }
    }
    ctx.fill();
    requestAnimationFrame(drawFlakes);
  }
  
  drawFlakes();

  // --- 2. Interactive Card Mouse Glow Effect ---
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // --- 3. Floating Header Scroll State ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 4. Mobile Menu Navigation Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Animate burger menu lines
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = nav.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
    spans[1].style.opacity = nav.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = nav.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
  });

  // --- 5. Interactive Scroll Animation ---
  const animateElements = document.querySelectorAll('.feature-card, .catalog-card, .booking-info, .booking-form-container, .section-header');
  
  // Set initial style for animation
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animateElements.forEach(el => {
    observer.observe(el);
  });

  // --- 6. Quick Book Button Handler ---
  const bookButtons = document.querySelectorAll('.card-btn');
  const gearSelect = document.getElementById('gear-type');
  
  bookButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const gearType = btn.getAttribute('data-gear');
      if (gearSelect && gearType) {
        gearSelect.value = gearType;
      }
      document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // --- 7. Booking Form Handler & Premium Modal Pop-up ---
  const bookingForm = document.getElementById('booking-form');
  const modal = document.getElementById('success-modal');
  const closeModalBtn = document.getElementById('close-modal');
  
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Animated submit button state
      const submitBtn = bookingForm.querySelector('.form-submit-btn');
      const originalText = submitBtn.innerText;
      submitBtn.innerText = 'Обрабатываем... ❄️';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        // Show success modal
        modal.classList.add('active');
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
        bookingForm.reset();
      }, 1500);
    });
  }
  
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }
});
