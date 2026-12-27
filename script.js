const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Website enquiry — Cork & Needle');
  const body = encodeURIComponent(
    `Name: ${data.get('name')}\nEmail / phone: ${data.get('contact')}\nEnquiry type: ${data.get('interest')}\n\nDetails:\n${data.get('message') || 'Not provided'}`
  );
  window.location.href = `mailto:trips@corkandneedle.travel?subject=${subject}&body=${body}`;
});
