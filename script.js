// Fermer le bandeau d'info (et s'en souvenir)
const banner = document.getElementById('banner');
const bannerClose = document.getElementById('bannerClose');

if (banner && bannerClose) {
  if (localStorage.getItem('bannerClosed') === '1') {
    banner.style.display = 'none';
  }
  bannerClose.addEventListener('click', () => {
    banner.style.display = 'none';
    localStorage.setItem('bannerClosed', '1');
  });
}
