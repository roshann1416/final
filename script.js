/* ============================================================
   AvailBook – script.js
   ============================================================ */

/* ---- Data: Service Cards ---- */
const SERVICES = [
  { id: 1, name: "QFX Cinemas – Labim",    cat: "movies",      emoji: "🎬", rating: 4.8, reviews: 1240, price: "Rs 500+", location: "Pulchowk, Lalitpur",   badge: "Popular" },
  { id: 2, name: "Big Movies – Durbar Marg", cat: "movies",    emoji: "🎥", rating: 4.6, reviews: 890,  price: "Rs 450+", location: "Durbar Marg, KTM",     badge: "Trending" },
  { id: 3, name: "Scissors & Style Salon",  cat: "haircuts",   emoji: "💇", rating: 4.9, reviews: 530,  price: "Rs 350+", location: "Jhamsikhel, Lalitpur", badge: "Top Rated" },
  { id: 4, name: "The Barber Studio",       cat: "haircuts",   emoji: "✂️", rating: 4.7, reviews: 410,  price: "Rs 250+", location: "Thamel, KTM",          badge: "New" },
  { id: 5, name: "Gaia Restaurant",         cat: "restaurants",emoji: "🍽", rating: 4.8, reviews: 780,  price: "Rs 1200+",location: "Jhamsikhel, Lalitpur", badge: "Popular" },
  { id: 6, name: "The Bakery Cafe",         cat: "restaurants",emoji: "☕", rating: 4.5, reviews: 620,  price: "Rs 800+", location: "Lazimpat, KTM",        badge: "Cozy" },
  { id: 7, name: "Himalayan Spa & Wellness",cat: "spa",        emoji: "💆", rating: 4.9, reviews: 310,  price: "Rs 2500+",location: "Naxal, KTM",           badge: "Luxe" },
  { id: 8, name: "Serenity Day Spa",        cat: "spa",        emoji: "🌿", rating: 4.6, reviews: 210,  price: "Rs 1800+",location: "Patan, Lalitpur",      badge: "New" },
  { id: 9, name: "Iron Paradise Gym",       cat: "fitness",    emoji: "🏋️", rating: 4.7, reviews: 450,  price: "Rs 1500/mo", location: "Baneshwor, KTM",   badge: "24/7" },
  { id: 10, name: "YogaFlow Studio",        cat: "fitness",    emoji: "🧘", rating: 4.9, reviews: 280,  price: "Rs 900/mo",  location: "Pulchowk, Lalitpur",badge: "Trending" },
  { id: 11, name: "KTM Social Nights",      cat: "events",     emoji: "🎉", rating: 4.6, reviews: 190,  price: "Rs 500+", location: "Thamel, KTM",          badge: "Hot" },
  { id: 12, name: "Boudha Cultural Events", cat: "events",     emoji: "🏛", rating: 4.8, reviews: 120,  price: "Rs 300+", location: "Boudha, KTM",          badge: "Cultural" },
];

/* ============================================================
   LOADER
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    // Trigger entrance animations
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('visible');
    });
  }, 1800);
});

/* ============================================================
   NAVBAR – scroll effect + active link + mobile toggle
   ============================================================ */
const navbar   = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const backTop  = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  backTop.classList.toggle('visible', y > 400);

  // Active nav link
  const sections = ['home','categories','services','booking','testimonials'];
  let current = '';
  sections.forEach(id => {
    const sec = document.getElementById(id);
    if (sec && y >= sec.offsetTop - 120) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ============================================================
   SERVICES – render + filter
   ============================================================ */
function renderCards(data) {
  const grid = document.getElementById('servicesGrid');
  if (!data.length) {
    grid.innerHTML = '<p style="text-align:center;color:var(--gray-400);grid-column:1/-1;padding:40px 0">No services found in this category.</p>';
    return;
  }
  grid.innerHTML = data.map((s, i) => `
    <div class="service-card" data-cat="${s.cat}" style="animation-delay:${i * .06}s">
      <div class="card-img-placeholder">
        <span>${s.emoji}</span>
        <div class="card-badge">${s.badge}</div>
      </div>
      <div class="card-body">
        <p class="card-cat">${s.cat}</p>
        <h4>${s.name}</h4>
        <div class="card-meta">
          <span class="card-rating">★ ${s.rating} <span>(${s.reviews.toLocaleString()})</span></span>
          <span class="card-price">${s.price}</span>
        </div>
      </div>
      <div class="card-footer">
        <span class="card-location">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${s.location}
        </span>
        <button class="card-book-btn" onclick="goToBook('${s.cat}','${s.name}')">Book Now</button>
      </div>
    </div>
  `).join('');
}

let currentFilter = 'all';

function applyFilter(btn, cat) {
  currentFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = cat === 'all' ? SERVICES : SERVICES.filter(s => s.cat === cat);
  renderCards(filtered);
}

function filterServices(cat) {
  currentFilter = cat;
  // Update filter buttons
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.textContent.toLowerCase().includes(cat));
  });
  renderCards(SERVICES.filter(s => s.cat === cat));
  // Scroll to services
  document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
}

function goToBook(cat, name) {
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  const sel = document.getElementById('serviceSelect');
  sel.value = cat;
}

// Init
renderCards(SERVICES);

/* ============================================================
   HERO SEARCH
   ============================================================ */
function setSearch(term) {
  document.getElementById('heroSearch').value = term;
  handleSearch();
}

function handleSearch() {
  const val = document.getElementById('heroSearch').value.trim().toLowerCase();
  if (!val) return;
  // Map keywords to categories
  const map = {
    movie: 'movies', cinema: 'movies', film: 'movies',
    hair: 'haircuts', salon: 'haircuts', barber: 'haircuts', cut: 'haircuts',
    restaurant: 'restaurants', food: 'restaurants', eat: 'restaurants', cafe: 'restaurants',
    spa: 'spa', massage: 'spa', wellness: 'spa',
    gym: 'fitness', fitness: 'fitness', yoga: 'fitness', workout: 'fitness',
    event: 'events', party: 'events', venue: 'events',
  };
  let matched = null;
  for (const [k, v] of Object.entries(map)) {
    if (val.includes(k)) { matched = v; break; }
  }
  if (matched) {
    filterServices(matched);
  } else {
    // Search by name
    const results = SERVICES.filter(s =>
      s.name.toLowerCase().includes(val) || s.location.toLowerCase().includes(val)
    );
    renderCards(results.length ? results : SERVICES);
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
  }
}

document.getElementById('heroSearch').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSearch();
});

/* ============================================================
   BOOKING FORM VALIDATION
   ============================================================ */
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  // Reset errors
  ['serviceErr','dateErr','timeErr','nameErr','emailErr'].forEach(id => {
    document.getElementById(id).textContent = '';
  });

  const service = document.getElementById('serviceSelect').value;
  const date    = document.getElementById('bookDate').value;
  const time    = document.getElementById('bookTime').value;
  const name    = document.getElementById('bookName').value.trim();
  const email   = document.getElementById('bookEmail').value.trim();

  if (!service) {
    document.getElementById('serviceErr').textContent = 'Please select a service.';
    valid = false;
  }
  if (!date) {
    document.getElementById('dateErr').textContent = 'Please pick a date.';
    valid = false;
  } else {
    const chosen = new Date(date);
    const today  = new Date();
    today.setHours(0,0,0,0);
    if (chosen < today) {
      document.getElementById('dateErr').textContent = 'Date cannot be in the past.';
      valid = false;
    }
  }
  if (!time) {
    document.getElementById('timeErr').textContent = 'Please choose a time.';
    valid = false;
  }
  if (!name) {
    document.getElementById('nameErr').textContent = 'Please enter your full name.';
    valid = false;
  } else if (name.length < 3) {
    document.getElementById('nameErr').textContent = 'Name must be at least 3 characters.';
    valid = false;
  }
  if (!email) {
    document.getElementById('emailErr').textContent = 'Please enter your email.';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('emailErr').textContent = 'Enter a valid email address.';
    valid = false;
  }

  if (valid) {
    bookingForm.style.display = 'none';
    document.getElementById('bookingSuccess').classList.remove('hidden');
  }
});

function resetBooking() {
  bookingForm.reset();
  bookingForm.style.display = '';
  document.getElementById('bookingSuccess').classList.add('hidden');
  ['serviceErr','dateErr','timeErr','nameErr','emailErr'].forEach(id => {
    document.getElementById(id).textContent = '';
  });
}

// Set min date to today for date input
const dateInput = document.getElementById('bookDate');
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth()+1).padStart(2,'0');
const dd = String(today.getDate()).padStart(2,'0');
dateInput.min = `${yyyy}-${mm}-${dd}`;

/* ============================================================
   AUTH MODALS
   ============================================================ */
const overlay     = document.getElementById('authOverlay');
const loginModal  = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');

// Open login / signup via nav links
document.querySelectorAll('a[href="#login"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    loginModal.classList.remove('hidden');
    signupModal.classList.add('hidden');
    overlay.classList.add('open');
  });
});
document.querySelectorAll('a[href="#signup"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    signupModal.classList.remove('hidden');
    loginModal.classList.add('hidden');
    overlay.classList.add('open');
  });
});

function closeModal() {
  overlay.classList.remove('open');
}
function switchToSignup() {
  loginModal.classList.add('hidden');
  signupModal.classList.remove('hidden');
}
function switchToLogin() {
  signupModal.classList.add('hidden');
  loginModal.classList.remove('hidden');
}

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ---- Login form validation ---- */
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  document.getElementById('lEmailErr').textContent = '';
  document.getElementById('lPassErr').textContent = '';

  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('lEmailErr').textContent = 'Enter a valid email.';
    valid = false;
  }
  if (!pass || pass.length < 6) {
    document.getElementById('lPassErr').textContent = 'Password must be at least 6 characters.';
    valid = false;
  }
  if (valid) {
    // Simulate success
    closeModal();
    showToast('Welcome back! You are now logged in. 🎉');
  }
});

/* ---- Signup form validation ---- */
document.getElementById('signupForm').addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  document.getElementById('sNameErr').textContent = '';
  document.getElementById('sEmailErr').textContent = '';
  document.getElementById('sPassErr').textContent = '';

  const name  = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass  = document.getElementById('signupPass').value;

  if (!name || name.length < 3) {
    document.getElementById('sNameErr').textContent = 'Please enter your full name.';
    valid = false;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById('sEmailErr').textContent = 'Enter a valid email.';
    valid = false;
  }
  if (!pass || pass.length < 8) {
    document.getElementById('sPassErr').textContent = 'Password must be at least 8 characters.';
    valid = false;
  }
  if (valid) {
    closeModal();
    showToast('Account created! Welcome to AvailBook 🎊');
  }
});

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(msg) {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed; bottom:90px; left:50%; transform:translateX(-50%) translateY(20px);
    background:#1f2937; color:white; padding:14px 28px; border-radius:50px;
    font-size:.88rem; font-weight:600; z-index:1000;
    box-shadow:0 8px 30px rgba(0,0,0,.2);
    border-left:4px solid #60BB46;
    transition:all .4s cubic-bezier(.34,1.56,.64,1);
    opacity:0; white-space:nowrap;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// Observe elements after a short delay to let them render
setTimeout(() => {
  document.querySelectorAll(
    '.cat-card, .service-card, .testi-card, .step-card, .booking-wrapper, .section-header'
  ).forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}, 200);

/* ============================================================
   SMOOTH SCROLLING for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
