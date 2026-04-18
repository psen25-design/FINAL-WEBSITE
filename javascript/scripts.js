document.getElementById('newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const emailInput = document.getElementById('email');
    const emailValue = emailInput.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (emailRegex.test(emailValue)) {
      alert('Thank you for subscribing!');
      emailInput.value = '';
    } else {
      alert('Please enter a valid email address.');
    }
  });