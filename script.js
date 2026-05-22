document.querySelectorAll('a[href^="#"]').forEach(link=>{link.addEventListener('click',e=>{const target=document.querySelector(link.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'});}})});


const menuToggle = document.querySelector('.menu-toggle');
const heroMenu = document.querySelector('.hero-menu');
if (menuToggle && heroMenu) {
  menuToggle.addEventListener('click', () => {
    const isOpen = heroMenu.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  heroMenu.querySelectorAll('a').forEach(item => {
    item.addEventListener('click', () => {
      heroMenu.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}
