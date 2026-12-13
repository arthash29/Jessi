const cover  = document.getElementById('cover');
const seal   = document.getElementById('seal');
const letter = document.getElementById('letter');

// Tap segel -> cover geser keluar ke kiri (300ms), surat kebuka di bawahnya
function openLetter() {
  if (cover.classList.contains('open')) return;
  letter.inert = false;
  letter.scrollTop = 0;
  cover.classList.add('open');
  setTimeout(() => { cover.hidden = true; }, 320);
}
seal.addEventListener('click', openLetter);

// Kalau ada gambar yang belum ditaruh di folder assets/, tampilkan kotak putus-putus
document.querySelectorAll('img').forEach((img) => {
  const mark = () => img.classList.add('missing');
  if (img.complete && img.naturalWidth === 0) mark();
  img.addEventListener('error', mark);
});