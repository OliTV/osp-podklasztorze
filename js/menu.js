document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (!mobileMenuButton || !mobileMenu) return;

    function setMobileMenu(open) {
        mobileMenu.classList.toggle('translate-x-full', !open);
        mobileMenuBackdrop.classList.toggle('opacity-0', !open);
        mobileMenuBackdrop.classList.toggle('pointer-events-none', !open);

        mobileMenuButton.setAttribute('aria-expanded', String(open));
        mobileMenu.setAttribute('aria-hidden', String(!open));
        mobileMenuBackdrop.setAttribute('aria-hidden', String(!open));

        document.body.classList.toggle('overflow-hidden', open);
    }

    mobileMenuButton.addEventListener('click', () => {
        const isOpen = mobileMenuButton.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
    });

    mobileMenuClose?.addEventListener('click', () => setMobileMenu(false));
    mobileMenuBackdrop?.addEventListener('click', () => setMobileMenu(false));

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            setMobileMenu(false);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            setMobileMenu(false);
        }
    });
});