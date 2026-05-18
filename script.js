/* ============================================================
   BOOPATHI K — PORTFOLIO JAVASCRIPT
   script.js
   ============================================================ */


/* ------------------------------------------------------------
   1. CUSTOM CURSOR
   ------------------------------------------------------------ */
const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;   // actual mouse position
let ringX  = 0, ringY  = 0;   // lagging ring position

// Track mouse
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Animate cursor + lagging ring
function animateCursor() {
  // Dot follows instantly
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';

  // Ring lerps (smooth lag)
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect on interactive elements
const hoverTargets = document.querySelectorAll(
  'a, button, .project-card, .about-card, .skill-tag, .contact-card'
);
hoverTargets.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorRing.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorRing.classList.remove('hover');
  });
});


/* ------------------------------------------------------------
   2. SCROLL REVEAL ANIMATION (IntersectionObserver)
   ------------------------------------------------------------ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // If revealed element contains skill bars, animate them
        entry.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
          const targetWidth = bar.dataset.width;
          setTimeout(() => {
            bar.style.width = targetWidth + '%';
          }, 200);
        });
      }
    });
  },
  { threshold: 0.15 }
);

// Observe all reveal classes
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
  revealObserver.observe(el);
});

// Also observe skill categories directly (so bars animate on scroll)
document.querySelectorAll('.skill-category').forEach((el) => {
  revealObserver.observe(el);
});


/* ------------------------------------------------------------
   3. STAGGERED PROJECT CARD ANIMATION DELAYS
   ------------------------------------------------------------ */
document.querySelectorAll('.project-card').forEach((card, index) => {
  card.style.transitionDelay = (index * 0.1) + 's';
});


/* ------------------------------------------------------------
   4. STICKY NAVBAR — background darkens on scroll
   ------------------------------------------------------------ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(13, 13, 13, 0.97)';
  } else {
    navbar.style.background = 'rgba(13, 13, 13, 0.85)';
  }
});


/* ------------------------------------------------------------
   5. MOBILE HAMBURGER MENU
   ------------------------------------------------------------ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close menu when any nav link is clicked
function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Also close on outside click
document.addEventListener('click', (e) => {
  if (
    mobileMenu.classList.contains('open') &&
    !mobileMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    mobileMenu.classList.remove('open');
  }
});


/* ------------------------------------------------------------
   6. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
   ------------------------------------------------------------ */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.style.color = '';                       // reset all
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--lime)';          // highlight active
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => sectionObserver.observe(section));


/* ------------------------------------------------------------
   7. SKILL BAR SHIMMER — retrigger on window resize
      (bars reset to 0 if hidden, re-animate on re-observe)
   ------------------------------------------------------------ */
window.addEventListener('resize', () => {
  document.querySelectorAll('.skill-category').forEach((el) => {
    if (el.classList.contains('visible')) {
      el.querySelectorAll('.skill-bar-fill').forEach((bar) => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
});


/* ------------------------------------------------------------
   8. SMOOTH SCROLL for all anchor links
   ------------------------------------------------------------ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ------------------------------------------------------------
   9. TYPING EFFECT on hero subtitle (optional enhancement)
   ------------------------------------------------------------ */
const roles = [
  'Python Full Stack Developer',
  'Django & REST API Builder',
  'React.js Frontend Developer',
  'Economics → Tech Career Switcher'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed   = 80;
const deletingSpeed = 40;
const pauseTime     = 2000;

// Only run if a #typing-target element exists in HTML
// (Add <span id="typing-target"></span> in hero if you want this)
const typingTarget = document.getElementById('typing-target');

function typeRole() {
  if (!typingTarget) return;

  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingTarget.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeRole, pauseTime);
      return;
    }
  } else {
    typingTarget.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex  = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, isDeleting ? deletingSpeed : typingSpeed);
}

typeRole();


/* ------------------------------------------------------------
   10. SCROLL PROGRESS BAR (top of page)
   ------------------------------------------------------------ */

// Create and inject the progress bar element
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
progressBar.style.cssText = `
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  width: 0%;
  background: linear-gradient(to right, var(--lime), var(--sky), var(--coral));
  z-index: 9999;
  transition: width 0.1s linear;
  pointer-events: none;
`;
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop    = window.scrollY;
  const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrollPercent + '%';
});


/* ------------------------------------------------------------
   11. CARD TILT EFFECT on project cards (subtle 3D)
   ------------------------------------------------------------ */
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;  // max 6deg
    const rotateY = ((x - centerX) / centerX) *  6;

    card.style.transform = `
      translateY(-8px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
    `;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    card.style.transition = 'transform 0.5s ease';
  });
});


/* ------------------------------------------------------------
   12. CONSOLE EASTER EGG 🥚
   ------------------------------------------------------------ */
console.log(`
%c👋 Hey Recruiter / Dev!
%cBoopathi K — Python Full Stack Developer
%c→ boopathipvk46@gmail.com
→ github.com/boopathipvk46-bit
→ linkedin.com/in/boopathi46
`,
  'color: #c8f135; font-size: 18px; font-weight: bold;',
  'color: #38bdf8; font-size: 14px;',
  'color: #888; font-size: 12px;'
);



