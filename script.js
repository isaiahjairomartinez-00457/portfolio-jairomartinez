/**
 * ISAIAH JAIRO MARTINEZ — PORTFOLIO
 * script.js — Interactions, Animations, Utilities
 */

/* ============================================
   CURSOR
   ============================================ */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

if (cursor && cursorFollower) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth follower animation
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor hover effects on interactive elements
  document.querySelectorAll('a, button, .glass-card, .skill-card, .project-card, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2)';
      cursorFollower.style.width = '50px';
      cursorFollower.style.height = '50px';
      cursorFollower.style.borderColor = 'rgba(66,133,244,0.7)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorFollower.style.width = '34px';
      cursorFollower.style.height = '34px';
      cursorFollower.style.borderColor = 'rgba(66,133,244,0.5)';
    });
  });
}


/* ============================================
   PARTICLES
   ============================================ */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.6 + 0.1};
    `;
    container.appendChild(p);
  }
}
createParticles();


/* ============================================
   NAVBAR — Scroll Effect & Active Link
   ============================================ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  // update nav links if sections exist
  if (document.querySelectorAll('section[id]').length) updateActiveNavLink();
  // call back-top handler safely
  try { handleBackTop(); } catch (e) { /* ignore until backTop is available */ }
});

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}


/* ============================================
   MOBILE MENU
   ============================================ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    // Animate hamburger lines
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      if (spans[0]) spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      if (spans[1]) spans[1].style.opacity = '0';
      if (spans[2]) spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}


/* ============================================
   DARK / LIGHT THEME TOGGLE
   ============================================ */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
if (typeof updateThemeIcon === 'function') updateThemeIcon(savedTheme);

if (themeToggle && themeIcon) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  if (!themeIcon) return;
  if (theme === 'dark') {
    themeIcon.className = 'fas fa-moon';
  } else {
    themeIcon.className = 'fas fa-sun';
  }
}


/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bars when skills section reveals
      if (entry.target.classList.contains('skills-category')) {
        animateSkillBars(entry.target);
      }
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// Run once on load for elements already in view (hero)
window.addEventListener('load', () => {
  // Trigger hero elements immediately
  document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 100);
  });
});


/* ============================================
   SKILL BAR ANIMATIONS
   ============================================ */
function animateSkillBars(container) {
  const fills = container.querySelectorAll('.skill-fill');
  fills.forEach((fill, i) => {
    setTimeout(() => {
      fill.classList.add('animated');
    }, i * 120);
  });
}

// Also observe skills section for bar animation
const skillsSection = document.getElementById('skills');
if (skillsSection) {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.skill-fill').forEach((fill, i) => {
          setTimeout(() => fill.classList.add('animated'), i * 120 + 200);
        });
        skillObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });
  skillObserver.observe(skillsSection);
}


/* ============================================
   BACK TO TOP
   ============================================ */
const backTop = document.getElementById('backTop');

function handleBackTop() {
  if (!backTop) return;
  if (window.scrollY > 400) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
}

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ============================================
   SMOOTH NAV LINK SCROLL
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


/* ============================================
   CONTACT FORM
   ============================================ */
function handleSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const btn = form.querySelector('button[type="submit"]');

  // Simulate sending
  btn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;

  setTimeout(() => {
    form.style.display = 'none';
    success.classList.add('visible');
  }, 1500);
}


/* ============================================
   TYPING EFFECT — Hero Title
   ============================================ */
function typeEffect(element, texts, speed = 100, pause = 2200) {
  if (!element) return;
  let textIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const currentText = texts[textIndex];
    if (!deleting) {
      element.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentText.length) {
        deleting = true;
        setTimeout(type, pause);
        return;
      }
    } else {
      element.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
    }
    setTimeout(type, deleting ? speed / 2 : speed);
  }
  type();
}

// Subtle floating animation for hero card
const heroCard = document.querySelector('.hero-card');
if (heroCard) {
  heroCard.style.animation = 'heroFloat 5s ease-in-out infinite';
}

// Inject keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes heroFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-12px); }
  }
`;
document.head.appendChild(style);


/* ============================================
   PROJECT CARD TILT EFFECT
   ============================================ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});


/* ============================================
   COUNTER ANIMATION — Hero Stats
   ============================================ */
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const increment = target / 40;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current) + suffix;
    }
  }, 40);
}

// Trigger counters when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        const statNums = document.querySelectorAll('.stat-num');
        statNums.forEach(num => {
          const text = num.textContent;
          const numVal = parseInt(text);
          if (!isNaN(numVal)) {
            const suffix = text.replace(numVal.toString(), '');
            animateCounter(num, numVal, suffix);
          }
        });
      }, 600);
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroSection = document.getElementById('home');
if (heroSection) heroObserver.observe(heroSection);


/* ============================================
   GLOWING TRAIL ON MOUSE (Subtle)
   ============================================ */
let lastTrail = 0;
document.addEventListener('mousemove', (e) => {
  if (Date.now() - lastTrail < 60) return;
  lastTrail = Date.now();

  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    left: ${e.clientX}px;
    top: ${e.clientY}px;
    width: 6px;
    height: 6px;
    background: rgba(66,133,244,0.35);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9990;
    transform: translate(-50%, -50%);
    animation: trailFade 0.6s ease forwards;
  `;
  document.body.appendChild(trail);
  setTimeout(() => trail.remove(), 600);
});

const trailStyle = document.createElement('style');
trailStyle.textContent = `
  @keyframes trailFade {
    from { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
    to   { opacity: 0;   transform: translate(-50%, -50%) scale(0); }
  }
`;
document.head.appendChild(trailStyle);


/* ============================================
   INIT — Run on DOMContentLoaded
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Trigger hero reveals after a short delay
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
      el.classList.add('visible');
    });
  }, 200);
});

/* ============================================
   AVATAR RING INTERACTIONS & LIGHTBOX
   ============================================ */
const avatarRing = document.getElementById('avatarRing');
const profileImg = document.getElementById('profileImg');

if (avatarRing) {
  // hover: subtle scale only
  avatarRing.addEventListener('mouseenter', () => {
    avatarRing.classList.add('ring-hover');
  });
  avatarRing.addEventListener('mouseleave', () => {
    avatarRing.classList.remove('ring-hover');
  });
}

// Lightbox: click image to open larger view
function createLightbox() {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.id = 'lightbox';
  const fullSrc = profileImg ? (profileImg.dataset && profileImg.dataset.full ? profileImg.dataset.full : profileImg.src) : 'assets/profile.png';
  lb.innerHTML = `
    <div class="lightbox-card">
      <img src="${fullSrc}" alt="Profile large" />
    </div>
    <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
  `;
  document.body.appendChild(lb);

  const closeBtn = lb.querySelector('.lightbox-close');
  closeBtn.addEventListener('click', () => lb.classList.remove('visible'));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) lb.classList.remove('visible');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('visible'); });
  return lb;
}

let lightboxEl = null;
if (profileImg) {
  profileImg.style.cursor = 'pointer';
  profileImg.addEventListener('click', () => {
    if (!lightboxEl) lightboxEl = createLightbox();
    lightboxEl.classList.add('visible');
  });
}
