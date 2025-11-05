// Show greeting message based on time
window.addEventListener('DOMContentLoaded', () => {
  const greeting = document.getElementById('greeting');
  if (greeting) {
    const hours = new Date().getHours();
    let message = '';

    if (hours < 12) message = 'Good Morning!';
    else if (hours < 18) message = 'Good Afternoon!';
    else message = 'Good Evening!';

    greeting.textContent = message;
  }

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
    });
  }
});

