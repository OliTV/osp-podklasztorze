document.addEventListener('DOMContentLoaded', () => {
    // Płynne przewijanie bez zostawiania #sekcja w pasku adresu
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(link => {
        link.addEventListener('click', event => {
            const id = link.getAttribute('href');
            const target = document.querySelector(id);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            history.replaceState(
                null,
                '',
                window.location.pathname + window.location.search
            );
        });
    });

    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});

window.addEventListener('load', () => {
    if (window.location.hash) {
        setTimeout(() => {
            history.replaceState(
                null,
                '',
                window.location.pathname + window.location.search
            );
        }, 100);
    }
});