document.addEventListener('DOMContentLoaded', function () {

  // Registration Form
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      // Reset
      document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
      document.querySelectorAll('.invalid-feedback').forEach(el => el.textContent = '');

      // Password match
      const pass = document.getElementById('password').value;
      const confirmPass = document.getElementById('confirmPassword').value;
      if (pass !== confirmPass) {
        document.getElementById('confirmPassword').classList.add('is-invalid');
        document.querySelector('#confirmPassword + .invalid-feedback').textContent = 'Passwords do not match.';
        isValid = false;
      }

      // Terms
      if (!document.getElementById('terms').checked) {
        document.getElementById('terms').classList.add('is-invalid');
        document.querySelector('#terms + .invalid-feedback').textContent = 'You must agree to the terms.';
        isValid = false;
      }

      // Required fields
      const requiredIds = ['fullName', 'email', 'phone', 'program', 'intake'];
      requiredIds.forEach(id => {
        const el = document.getElementById(id);
        if (!el.value.trim()) {
          el.classList.add('is-invalid');
          isValid = false;
        }
      });

      // Study mode
      if (!document.querySelector('input[name="studyMode"]:checked')) {
        document.querySelector('.invalid-feedback').closest('.col-12').querySelector('.invalid-feedback').textContent = 'Please choose a study mode.';
        isValid = false;
      }

      if (isValid) {
        document.getElementById('registerMessage').innerHTML = 
          '<div class="alert alert-success">✅ Application submitted successfully! We will contact you soon.</div>';
      }
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const ans = parseInt(document.getElementById('spamCheck').value);
      const res = document.getElementById('contactMessageResponse');
      if (ans === 5) {
        res.innerHTML = '<div class="text-success">✅ Message sent! We’ll get back to you shortly.</div>';
        contactForm.reset();
      } else {
        res.innerHTML = '<div class="text-danger">❌ Incorrect answer. Please try again.</div>';
      }
    });
  }

  // Scroll to Top
  const btn = document.getElementById('scrollTopBtn');
  if (btn) {
    window.addEventListener('scroll', () => {
      btn.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});