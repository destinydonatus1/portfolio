/**
 * =========================================================================
 * Destiny Digital Studio - Interactive Logic & Micro-Interactions
 * =========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Set current year in footer
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 1. Ambient Background Canvas
  initAmbientCanvas();

  // 2. Theme Toggle (Dark / Light Mode)
  initThemeToggle();

  // 3. Mobile Navigation Menu
  initMobileMenu();

  // 4. Scroll Spy for Active Navigation
  initScrollSpy();

  // 5. Portfolio Category Filter
  initProjectsFilter();

  // 6. Case Study Modals
  initModals();

  // 7. Client Inquiry Form
  initContactForm();
});

/**
 * Ambient interactive canvas particle background
 */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  const particleCount = Math.min(Math.floor(window.innerWidth / 28), 40);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.radius = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.45 + 0.15;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(129, 140, 248, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/**
 * Theme Toggle Functionality (Dark / Light)
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const toggleBtnMobile = document.getElementById('theme-toggle-mobile');
  const html = document.documentElement;

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    html.classList.remove('dark');
  } else {
    html.classList.add('dark');
  }

  function toggle() {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (window.lucide) window.lucide.createIcons();
  }

  if (toggleBtn) toggleBtn.addEventListener('click', toggle);
  if (toggleBtnMobile) toggleBtnMobile.addEventListener('click', toggle);
}

/**
 * Mobile Navigation Drawer
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

/**
 * Active Navigation Link on Scroll
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 140;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active-nav');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active-nav');
      }
    });
  });
}

/**
 * Portfolio Filtering by Category
 */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.project-filter');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filter === 'all' || cardCategory === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Case Study Project Data
 */
const caseStudyData = {
  luxe: {
    title: 'Luxe Interior Architecture',
    service: 'Wix Studio Website Development',
    outcome: '+140% Qualified Inbound Inquiries',
    summary: 'Luxe Interiors needed a digital experience matching their ultra-luxury residential design portfolio. We engineered a bespoke Wix Studio build featuring fluid grid layouts, interactive project walkthroughs, and automated consultation booking.',
    deliverables: [
      'Custom Wix Studio responsive breakpoint architecture (Desktop, Tablet, Mobile)',
      'Dynamic CMS collections for high-res portfolio project showcases',
      'Integrated Wix Bookings & client inquiry qualification workflow',
      'SEO structured data for local interior design visibility'
    ],
    results: [
      '140% increase in high-ticket consultation requests within 60 days',
      'Average session duration increased from 42s to 3m 15s',
      'Achieved a 99 mobile responsiveness score on Google Lighthouse'
    ]
  },
  apex: {
    title: 'Apex Advisory Group',
    service: 'Website Enhancement & Redesign',
    outcome: '99 Mobile Performance Score',
    summary: 'Apex Advisory was losing high-net-worth clients due to a clunky, outdated website built 7 years ago. We conducted a full brand and UX overhaul, streamlining complex service offerings into intuitive client pathways.',
    deliverables: [
      'Comprehensive information architecture and user journey restructuring',
      'Modern, high-trust corporate aesthetic with bespoke typography and iconography',
      'Conversion-focused landing page design with frictionless lead magnets',
      'Complete elimination of layout shifts and legacy plugin vulnerabilities'
    ],
    results: [
      'Lead bounce rate plunged from 68% down to 24%',
      'Client inquiry form completions climbed by +185%',
      'Google PageSpeed mobile rating leapt from 38 to 99'
    ]
  },
  verdant: {
    title: 'Verdant Health & Wellness',
    service: 'Search Engine Optimization (SEO)',
    outcome: 'Top 3 Ranking for High-Intent Keywords',
    summary: 'A multi-location clinic with zero organic search presence was relying entirely on paid advertising. We launched an exhaustive on-page, technical, and local SEO campaign that established them as market leaders.',
    deliverables: [
      'Targeted keyword strategy targeting high-intent commercial health queries',
      'Complete on-page metadata, semantic headings, and alt-tag optimization',
      'Google Business Profile integration, schema markup, and citation alignment',
      'Technical SEO cleanup: canonicalization, 301 redirects, and XML sitemaps'
    ],
    results: [
      'Ranked #1 for 14 primary regional search keywords',
      '210% surge in organic non-branded search traffic over 90 days',
      'Reduced cost-per-acquisition by 62% by shifting spend from paid ads to SEO'
    ]
  },
  nova: {
    title: 'Nova Law Partners',
    service: 'Wix Website Development & Booking',
    outcome: 'Streamlined Client Case Intake',
    summary: 'Nova Law required a prestigious online presence capable of vetting potential legal clients automatically. We built an authoritative Wix site with secure intake logic and automated calendar scheduling.',
    deliverables: [
      'Tailored practice-area content hubs answering core client questions',
      'Secure multi-step consultation scheduling funnel',
      'Fast-loading interactive FAQ and attorney credential badges',
      'WCAG AA accessible color contrast and keyboard navigation'
    ],
    results: [
      'Over 80 qualified case inquiries processed within the first quarter',
      'Saved the legal admin team 12+ hours weekly in manual phone scheduling'
    ]
  },
  cobalt: {
    title: 'Cobalt Logistics',
    service: 'Performance & Mobile Optimization',
    outcome: '< 1.1s Total Load Speed',
    summary: 'A fast-growing freight broker whose website was suffering from slow mobile speeds, uncompressed assets, and heavy script execution. We overhauled their site performance to deliver instant page loads on any device.',
    deliverables: [
      'Lossless compression and WebP conversion for over 400 site images',
      'Eliminated render-blocking resources and deferred non-critical scripts',
      'Refined mobile tap targets and thumb-zone responsive navigation',
      'Implemented edge CDN caching strategies'
    ],
    results: [
      'Mobile load time slashed from 6.8s to 1.05s',
      'Achieved all green metrics across Google Core Web Vitals (LCP, FID, CLS)',
      'Mobile conversion rate improved by +74%'
    ]
  },
  haven: {
    title: 'Haven Retreats & Hospitality',
    service: 'Enhancement & Experience Redesign',
    outcome: '+85% Direct Booking Engagement',
    summary: 'Haven Retreats was losing booking revenue to high-commission third-party travel platforms. We redesigned their digital booking funnel into an immersive editorial experience that drives direct bookings.',
    deliverables: [
      'Editorial magazine-style layout showcasing property photography',
      'Seamless 2-step direct room reservation interface',
      'Interactive resort amenity tours and guest reviews integration',
      'Cross-device responsive perfection'
    ],
    results: [
      'Direct reservations rose by 85%, dramatically saving on OTA fees',
      'Guest feedback highlighted the ease and elegance of the new booking flow'
    ]
  }
};

/**
 * Modals Handling
 */
function initModals() {
  const projectModal = document.getElementById('project-modal');
  const closeProjectBtn = document.getElementById('close-project-modal');
  const detailBtns = document.querySelectorAll('.project-details-btn');
  const modalContent = document.getElementById('modal-project-content');

  detailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pKey = btn.getAttribute('data-project');
      const data = caseStudyData[pKey];
      if (!data) return;

      modalContent.innerHTML = `
        <div class="mb-6">
          <div class="flex items-center gap-2 mb-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-mono bg-brand-500/20 text-brand-300 border border-brand-500/30">
              ${data.service}
            </span>
            <span class="px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              ${data.outcome}
            </span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold text-white mt-3">${data.title}</h2>
        </div>

        <div class="space-y-4 mb-6">
          <h4 class="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">The Challenge & Approach</h4>
          <p class="text-slate-300 text-sm leading-relaxed">${data.summary}</p>
        </div>

        <div class="space-y-3 mb-6">
          <h4 class="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">Key Deliverables</h4>
          <ul class="text-slate-300 text-sm space-y-2 list-disc list-inside">
            ${data.deliverables.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>

        <div class="space-y-3 mb-8">
          <h4 class="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">Business Impact & Results</h4>
          <div class="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
            ${data.results.map(r => `<div class="flex items-center gap-2 text-xs sm:text-sm text-emerald-300"><i data-lucide="trending-up" class="w-4 h-4 shrink-0 text-emerald-400"></i><span>${r}</span></div>`).join('')}
          </div>
        </div>

        <div class="flex items-center gap-3 pt-4 border-t border-slate-800">
          <a href="#contact" class="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-violet hover:from-brand-500 hover:to-accent-violet text-white font-semibold text-sm text-center transition-colors">
            Start a Similar Project
          </a>
        </div>
      `;

      projectModal.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();

      // Hook modal CTA
      const modalCta = modalContent.querySelector('a[href="#contact"]');
      if (modalCta) {
        modalCta.addEventListener('click', () => {
          projectModal.classList.add('hidden');
        });
      }
    });
  });

  if (closeProjectBtn) {
    closeProjectBtn.addEventListener('click', () => {
      projectModal.classList.add('hidden');
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.classList.add('hidden');
  });
}

/**
 * Toast Notification Utility
 */
function showToast(title, message) {
  const toast = document.getElementById('toast');
  const titleEl = document.getElementById('toast-title');
  const msgEl = document.getElementById('toast-message');

  if (!toast || !titleEl || !msgEl) return;

  titleEl.textContent = title;
  msgEl.textContent = message;

  toast.classList.remove('translate-y-24', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-24', 'opacity-0');
  }, 4500);
}

/**
 * Client Inquiry Form Handler
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span>Sending Your Inquiry...</span>
    `;

    setTimeout(() => {
      const name = document.getElementById('name').value;
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      if (window.lucide) window.lucide.createIcons();

      showToast(
        'Project Inquiry Received!',
        `Thank you ${name || 'there'}! I will review your website details and reply within 24 hours.`
      );
    }, 1200);
  });
}
