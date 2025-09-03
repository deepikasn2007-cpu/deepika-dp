function openProject(url) {
  window.open(url, '_blank');
}

document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  document.getElementById('formMessage').textContent = "Thanks for reaching out!";
  this.reset();
});

