// ===============================
// HAMBURGER MENU
// ===============================
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

function toggleMenu() {
    mobileMenu.classList.add('hidden');
}

// ===============================
// CONTACT FORM
// ===============================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nama = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const pesan = document.getElementById('msgInput').value.trim();

    if (nama === "" || email === "" || pesan === "") {
        alert("Mohon isi semua field!");
        return;
    }

    alert(`Terima kasih ${nama}, pesan Anda berhasil dikirim (simulasi).`);

    contactForm.reset();
});

// ===============================
// NAVBAR SCROLL EFFECT (OPSIONAL)
// ===============================
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
    } else {
        navbar.classList.remove('shadow-lg');
    }
});
