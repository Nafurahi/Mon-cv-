document.addEventListener('DOMContentLoaded', () => {
    // 1. Année dynamique
    document.getElementById('year').textContent = new Date().getFullYear();

    // 2. Mode Sombre / Mode Clair
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i> Mode Clair';
    }

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');

        if (isDark) {
            themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i> Mode Clair';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i> Mode Sombre';
            localStorage.setItem('theme', 'light');
        }
    });

    // 3. Animation d'apparition des cartes au défilement
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));

    // 4. Bouton Retour en haut
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 5. Gestion du Formulaire de Contact
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        formStatus.className = 'form-status success';
        formStatus.textContent = `Merci ${name} ! Votre message a été envoyé avec succès. Une réponse vous sera envoyée à ${email}.`;

        contactForm.reset();

        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    });
});