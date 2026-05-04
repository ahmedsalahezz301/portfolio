// ============================================
// DOM Elements
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');
const cursorFollower = document.querySelector('.cursor-follower');
const contactForm = document.getElementById('contactForm');
const currentYear = document.getElementById('currentYear');
const skillBars = document.querySelectorAll('.skill-progress');
const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade');

// ============================================
// Set Current Year
// ============================================
currentYear.textContent = new Date().getFullYear();

// ============================================
// Navbar Scroll Effect
// ============================================
let lastScroll = 0;

function handleNavbarScroll() {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScroll = currentScroll;
}

// ============================================
// Mobile Navigation Toggle
// ============================================
function toggleMobileNav() {
  const isActive = navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
  navToggle.setAttribute('aria-expanded', isActive);
  document.body.style.overflow = isActive ? 'hidden' : '';
}

navToggle.addEventListener('click', toggleMobileNav);

// Close mobile nav when clicking a link
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
      toggleMobileNav();
    }
  });
});

// Close mobile nav when clicking outside
document.addEventListener('click', (e) => {
  if (navMenu.classList.contains('active') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)) {
    toggleMobileNav();
  }
});

// ============================================
// Active Navigation Link on Scroll
// ============================================
const sections = document.querySelectorAll('section[id]');

function updateActiveNavLink() {
  const scrollPos = window.pageYOffset + 200;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ============================================
// Back to Top Button
// ============================================
function toggleBackToTop() {
  if (window.pageYOffset > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// Scroll Reveal Animation (Intersection Observer)
// ============================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ============================================
// Skill Bar Animation
// ============================================
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progress = entry.target.getAttribute('data-progress');
        entry.target.style.width = `${progress}%`;
        skillObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.5,
  }
);

skillBars.forEach((bar) => skillObserver.observe(bar));

// ============================================
// Custom Cursor (Desktop Only)
// ============================================
if (window.matchMedia('(hover: hover)').matches && cursorFollower) {
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;

    cursorFollower.style.transform = `translate(${cursorX - 10}px, ${cursorY - 10}px)`;
    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Cursor hover effects
  const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-card, .tool-tag, .tech-icon');

  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => cursorFollower.classList.add('active'));
    el.addEventListener('mouseleave', () => cursorFollower.classList.remove('active'));
  });
}

// ============================================
// Contact Form Validation
// ============================================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.add('error');
  error.textContent = message;
}

function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.remove('error');
  error.textContent = '';
}

function validateForm() {
  let isValid = true;

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Clear previous errors
  clearError('name', 'nameError');
  clearError('email', 'emailError');
  clearError('message', 'messageError');

  if (!name) {
    showError('name', 'nameError', 'Please enter your name.');
    isValid = false;
  }

  if (!email) {
    showError('email', 'emailError', 'Please enter your email.');
    isValid = false;
  } else if (!validateEmail(email)) {
    showError('email', 'emailError', 'Please enter a valid email address.');
    isValid = false;
  }

  if (!message) {
    showError('message', 'messageError', 'Please enter a message.');
    isValid = false;
  }

  return isValid;
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (validateForm()) {
    // Simulate form submission
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = `
      <span>Sending...</span>
      <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10" stroke-dasharray="31.4" stroke-dashoffset="10"/>
      </svg>
    `;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      contactForm.reset();
      document.getElementById('formSuccess').classList.add('show');

      setTimeout(() => {
        document.getElementById('formSuccess').classList.remove('show');
      }, 5000);
    }, 1500);
  }
});

// Clear errors on input
['name', 'email', 'message'].forEach((id) => {
  document.getElementById(id).addEventListener('input', () => {
    clearError(id, `${id}Error`);
  });
});

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  });
});

// ============================================
// Combined Scroll Handler
// ============================================
function onScroll() {
  handleNavbarScroll();
  updateActiveNavLink();
  toggleBackToTop();
}

window.addEventListener('scroll', onScroll, { passive: true });

// Initial call
onScroll();

// ============================================
// Add spinner animation to styles dynamically
// ============================================
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

// ============================================
// Console Easter Egg
// ============================================
console.log(
  '%c👋 Hey there, curious developer!',
  'font-size: 18px; font-weight: bold; color: #6366f1;'
);
console.log(
  '%cLike what you see? Let\'s connect!',
  'font-size: 14px; color: #a1a1aa;'
);
console.log(
  '%c📧 alex.chen@example.com',
  'font-size: 12px; color: #22c55e;'
);
