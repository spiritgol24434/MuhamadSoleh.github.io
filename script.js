// Animasi muncul saat di-scroll
const items = document.querySelectorAll('.fade');

function showOnScroll() {
  const triggerBottom = window.innerHeight * 0.9;
  items.forEach(item => {
    const boxTop = item.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      item.classList.add('show');
    }
  });
}

window.addEventListener('scroll', showOnScroll);
showOnScroll();
