const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    const submitBtn = contactForm.querySelector('.submit-btn');
    const statusEl = document.getElementById('formStatus');

    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        }
        if (statusEl) {
            statusEl.textContent = '';
            statusEl.className = 'form-status';
        }

        try {
            const formData = new FormData(contactForm);
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });

            if (!response.ok) {
                throw new Error('Form submission failed');
            }

            contactForm.reset();
            if (statusEl) {
                statusEl.textContent = "Thank you — your message has been sent. We'll be in touch shortly.";
                statusEl.classList.add('form-status--success');
            }
        } catch (err) {
            if (statusEl) {
                statusEl.textContent = 'Sorry, there was a problem sending your message. Please try again.';
                statusEl.classList.add('form-status--error');
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit';
            }
        }
    });
}
