const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', function () {
  menu.classList.toggle('hidden');
});
// Galeri foto dengan indikator titik (hanya aktif di halaman yang punya galeri)
const gallery = document.getElementById('gallery');

if (gallery) {
  const dots = document.querySelectorAll('.dot');

  function updateDots() {
    const index = Math.round(gallery.scrollLeft / gallery.clientWidth);
    dots.forEach(function (dot, i) {
      dot.classList.toggle('bg-blue-600', i === index);
      dot.classList.toggle('bg-slate-300', i !== index);
    });
  }

  gallery.addEventListener('scroll', updateDots);

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      gallery.scrollTo({ left: i * gallery.clientWidth, behavior: 'smooth' });
    });
  });
}