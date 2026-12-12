const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mainNav.classList.remove('open')));
}
document.getElementById('year').textContent = new Date().getFullYear();

// Google Ads conversion tracking can be added after the Google Ads account
// and conversion actions are created. Do not count every click as a confirmed job.
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
  link.addEventListener('click', () => {
    // Optional: send a Google Ads/GA4 event here after tracking IDs are configured.
  });
});
