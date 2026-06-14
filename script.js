/**
 * SAR EXPRESS TRADERS - INTERACTIVE SCRIPTS
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Header Class Switch
    const header = document.getElementById('main-header');
    const handleScroll = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on load

    // 2. Mobile Drawer Navigation Toggle
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    };

    const closeMenu = () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', toggleMenu);
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // 3. Highlight Nav Item on Scroll
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));

    // 4. Quotation Request Form Validation & Action
    const quoteForm = document.getElementById('quote-form');
    const toastContainer = document.getElementById('toast-container');

    // Display Custom Toast
    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let iconSvg = '';
        if (type === 'success') {
            iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`;
        } else {
            iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
        }

        toast.innerHTML = `
            ${iconSvg}
            <span>${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('fade-out');
            toast.addEventListener('animationend', () => {
                toast.remove();
            });
        }, 4000);
    };

    // Errors controls
    const setError = (inputElement) => {
        inputElement.parentElement.classList.add('error');
    };

    const clearError = (inputElement) => {
        inputElement.parentElement.classList.remove('error');
    };

    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    // Submit handler
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let formIsValid = true;
            
            const nameEl = document.getElementById('client-name');
            const emailEl = document.getElementById('client-email');
            const serviceEl = document.getElementById('client-service');
            const messageEl = document.getElementById('client-message');

            // Name
            if (nameEl.value.trim() === '') {
                setError(nameEl);
                formIsValid = false;
            } else {
                clearError(nameEl);
            }

            // Email
            if (emailEl.value.trim() === '' || !isValidEmail(emailEl.value.trim())) {
                setError(emailEl);
                formIsValid = false;
            } else {
                clearError(emailEl);
            }

            // Service
            if (serviceEl.value === '') {
                setError(serviceEl);
                formIsValid = false;
            } else {
                clearError(serviceEl);
            }

            // Message
            if (messageEl.value.trim() === '') {
                setError(messageEl);
                formIsValid = false;
            } else {
                clearError(messageEl);
            }

            // Fire Simulation if clean
            if (formIsValid) {
                const submitBtn = document.getElementById('btn-submit-quote');
                const btnLabel = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = `
                    <span>Generating Quotation...</span>
                    <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>
                `;

                if (!document.getElementById('spinner-rotation-style')) {
                    const style = document.createElement('style');
                    style.id = 'spinner-rotation-style';
                    style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
                    document.head.appendChild(style);
                }

                setTimeout(() => {
                    showToast('Quotation request submitted! We will contact you soon.', 'success');
                    quoteForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = btnLabel;
                }, 1500);

            } else {
                showToast('Please fill in all required fields correctly.', 'error');
            }
        });

        // Event listeners to dynamically wipe error messages on user typing
        const fields = quoteForm.querySelectorAll('input, select, textarea');
        fields.forEach(field => {
            field.addEventListener('input', () => {
                if (field.value.trim() !== '') {
                    clearError(field);
                }
            });
        });
        
        const serviceSelect = document.getElementById('client-service');
        if (serviceSelect) {
            serviceSelect.addEventListener('change', () => {
                if (serviceSelect.value !== '') {
                    clearError(serviceSelect);
                }
            });
        }
    }
});
