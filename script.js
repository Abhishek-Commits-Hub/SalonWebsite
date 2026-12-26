const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// name, price, image
const services = [
    ['Haircut', 35, 'haircut'],
    ['Beard Trim', 20, 'beard'],
    ['Hair Wash', 15, 'wash'],
    ['Kids Cut', 25, 'kids'],
    ['Shave', 30, 'shave'],
    ['Hair Styling', 28, 'styling']
];

$('#slider').innerHTML = services.map(([name, price, img]) => `
  <button class="card" data-book="${name}">
    <span class="photo" style="--img:url(assets/${img}.png)"></span>
    <span><strong>${name}</strong><br>$${price}</span>
  </button>`).join('');

$('#prices').innerHTML = services.map(([name, price]) =>
    `<li><strong>${name}</strong><span>$${price}</span></li>`).join('');

services.forEach(([name]) => $('#service').add(new Option(name, name)));

// Booking popup
const modal = $('#modal');
$$('[data-book]').forEach(button => button.addEventListener('click', () => {
    $('#service').value = button.dataset.book;
    $('#status').textContent = '';
    modal.showModal();
}));
$('#close').onclick = () => modal.close();

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
$('#date').min = today.toISOString().split('T')[0];

$('#booking').onsubmit = e => {
    e.preventDefault();
    $('#status').textContent = 'Demo form: your appointment is not booked. Please call us.';
};
$('#news').onsubmit = e => {
    e.preventDefault();
    $('#news-status').textContent = 'Demo form: you have not been subscribed.';
};

// Slider arrows
const slider = $('#slider');
const move = direction => slider.scrollBy({
    left: direction * (slider.firstElementChild.offsetWidth + 12),
    behavior: 'smooth'
});
$('#prev').onclick = () => move(-1);
$('#next').onclick = () => move(1);

// Mobile menu
const links = $('.links'), toggle = $('#toggle');
const setMenu = open => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
};
toggle.onclick = () => setMenu(!links.classList.contains('open'));
links.onclick = e => { if (e.target.closest('a')) setMenu(false); };

// Active menu link and scroll animations
if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        reveal.unobserve(entry.target);
    }), { threshold: 0.1 });
    $$('.reveal').forEach(el => reveal.observe(el));
}

$('#year').textContent = new Date().getFullYear();

// Active navigation link
const navLinks = [...$$('.links a')];

function updateActiveLink() {
    let current = navLinks[0];

    navLinks.forEach(a => {
        if ($(a.hash).getBoundingClientRect().top <= 150) current = a;
    });

    // At the bottom of the page, select Contact
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = navLinks[navLinks.length - 1];
    }

    navLinks.forEach(a => a.classList.toggle('active', a === current));
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('resize', updateActiveLink);
updateActiveLink();