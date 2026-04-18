/* =============================================
   BookVerse — External JavaScript (script.js)
   ============================================= */

// =============================================
// 1. MOBILE HAMBURGER MENU
// =============================================
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    // Close nav when any link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }
});

// =============================================
// 2. ANIMATED STATS COUNTER
// =============================================
document.addEventListener('DOMContentLoaded', function () {
  const counters = document.querySelectorAll('.stat-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (counter) {
    observer.observe(counter);
  });
});

function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1600;
  const step     = target / (duration / 16);
  let current    = 0;

  const timer = setInterval(function () {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

// =============================================
// 3. CARD FILTER SYSTEM
// =============================================
function filterCards(category, btn) {
  // Update active button state
  var buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(function (b) { b.classList.remove('active'); });
  btn.classList.add('active');

  // Show / hide cards
  var cards = document.querySelectorAll('#novels-grid .card');
  cards.forEach(function (card) {
    var cardCat = card.getAttribute('data-cat');
    if (category === 'all' || cardCat === category) {
      card.style.display = '';
      card.style.animation = 'none';
      // Re-trigger animation
      void card.offsetWidth;
      card.style.animation = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// =============================================
// 4. NEWSLETTER SUBSCRIPTION
// =============================================
function subscribeNewsletter() {
  var emailInput = document.getElementById('nl-email');
  var msgEl      = document.getElementById('nl-msg');

  if (!emailInput || !msgEl) return;

  var email = emailInput.value.trim();
  msgEl.style.color = '#e05252';

  if (!email) {
    msgEl.textContent = 'Please enter your email address.';
    return;
  }

  if (!isValidEmail(email)) {
    msgEl.textContent = 'Please enter a valid email address.';
    return;
  }

  msgEl.style.color = '#4caf6e';
  msgEl.textContent = '🎉 You\'re subscribed! Welcome to BookVerse.';
  emailInput.value = '';

  // Reset message after 4 seconds
  setTimeout(function () {
    msgEl.textContent = '';
  }, 4000);
}

// =============================================
// 5. LOGIN / SIGNUP TABS
// =============================================
function switchTab(tab) {
  var loginForm  = document.getElementById('form-login');
  var signupForm = document.getElementById('form-signup');
  var tabLogin   = document.getElementById('tab-login');
  var tabSignup  = document.getElementById('tab-signup');

  if (!loginForm || !signupForm) return;

  clearErrors();

  if (tab === 'login') {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
  } else {
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    tabSignup.classList.add('active');
    tabLogin.classList.remove('active');
  }
}

// =============================================
// 6. LOGIN FORM VALIDATION
// =============================================
function handleLogin() {
  clearErrors();
  var email = document.getElementById('login-email');
  var pw    = document.getElementById('login-pw');
  var valid = true;

  if (!email || !pw) return;

  if (!email.value.trim()) {
    showError('err-login-email', 'Email is required.');
    valid = false;
  } else if (!isValidEmail(email.value.trim())) {
    showError('err-login-email', 'Please enter a valid email.');
    valid = false;
  }

  if (!pw.value.trim()) {
    showError('err-login-pw', 'Password is required.');
    valid = false;
  } else if (pw.value.length < 6) {
    showError('err-login-pw', 'Password must be at least 6 characters.');
    valid = false;
  }

  if (valid) {
    showSuccess('Welcome back! 🎉', 'You have successfully logged in to BookVerse.');
  }
}

// =============================================
// 7. SIGNUP FORM VALIDATION
// =============================================
function handleSignup() {
  clearErrors();
  var name  = document.getElementById('signup-name');
  var email = document.getElementById('signup-email');
  var pw    = document.getElementById('signup-pw');
  var valid = true;

  if (!name || !email || !pw) return;

  if (!name.value.trim()) {
    showError('err-signup-name', 'Please enter your name.');
    valid = false;
  }

  if (!email.value.trim()) {
    showError('err-signup-email', 'Email is required.');
    valid = false;
  } else if (!isValidEmail(email.value.trim())) {
    showError('err-signup-email', 'Please enter a valid email.');
    valid = false;
  }

  if (!pw.value.trim()) {
    showError('err-signup-pw', 'Password is required.');
    valid = false;
  } else if (pw.value.length < 6) {
    showError('err-signup-pw', 'Password must be at least 6 characters.');
    valid = false;
  }

  if (valid) {
    showSuccess('Account Created! 🎉', 'Welcome to BookVerse. Your account is ready.');
  }
}

// =============================================
// 8. PASSWORD VISIBILITY TOGGLE
// =============================================
function togglePassword(inputId, btn) {
  var input = document.getElementById(inputId);
  if (!input) return;

  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

// =============================================
// 9. PASSWORD STRENGTH INDICATOR
// =============================================
document.addEventListener('DOMContentLoaded', function () {
  var pwInput    = document.getElementById('signup-pw');
  var strengthEl = document.getElementById('pw-strength');

  if (!pwInput || !strengthEl) return;

  pwInput.addEventListener('input', function () {
    var val      = pwInput.value;
    var strength = 0;

    if (val.length >= 6)                      strength++;
    if (val.length >= 10)                     strength++;
    if (/[A-Z]/.test(val))                    strength++;
    if (/[0-9]/.test(val))                    strength++;
    if (/[^A-Za-z0-9]/.test(val))            strength++;

    var colors = ['#e05252', '#e87a2a', '#e5b55b', '#71b280', '#4caf6e'];
    var widths = ['20%', '40%', '60%', '80%', '100%'];

    strengthEl.style.background = colors[strength - 1] || '#2e2e2e';
    strengthEl.style.width      = widths[strength - 1] || '0%';
  });
});

// =============================================
// 10. HELPER FUNCTIONS
// =============================================
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(id, message) {
  var el = document.getElementById(id);
  if (el) el.textContent = message;
}

function clearErrors() {
  var errors = document.querySelectorAll('.form-err');
  errors.forEach(function (el) { el.textContent = ''; });
}

function showSuccess(title, msg) {
  var formLogin  = document.getElementById('form-login');
  var formSignup = document.getElementById('form-signup');
  var tabs       = document.querySelector('.auth-tabs');
  var successEl  = document.getElementById('auth-success');
  var titleEl    = document.getElementById('success-title');
  var msgEl      = document.getElementById('success-msg');

  if (!successEl) return;

  if (formLogin)  formLogin.classList.add('hidden');
  if (formSignup) formSignup.classList.add('hidden');
  if (tabs)       tabs.classList.add('hidden');

  if (titleEl) titleEl.textContent = title;
  if (msgEl)   msgEl.textContent   = msg;

  successEl.classList.remove('hidden');
}

// =============================================
// 11. SCROLL REVEAL ANIMATION
// =============================================
document.addEventListener('DOMContentLoaded', function () {
  var revealEls = document.querySelectorAll('.section, .stats, .newsletter');
  if (!revealEls.length) return;

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = '1';
        entry.target.style.transform  = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(function (el) {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(20px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    revealObserver.observe(el);
  });
});
