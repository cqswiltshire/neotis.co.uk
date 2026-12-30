const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(this);
        const name = formData.get('Name') || '';
        const jobTitle = formData.get('JobTitle') || '';
        const company = formData.get('Company') || '';
        const email = formData.get('Email') || '';
        const phone = formData.get('Phone') || '';
        const subject = formData.get('Subject') || 'Contact Form Submission';
        const message = formData.get('Message') || '';

        const bodyParts = [message, ''];
        if (name) bodyParts.push(name);
        if (jobTitle) bodyParts.push(jobTitle);
        if (company) bodyParts.push(company);
        if (email) bodyParts.push(email);
        if (phone) bodyParts.push(phone);

        const bodyString = bodyParts.join('\n');
        const mailtoLink = `mailto:enquiries@neotis.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyString)}`;
        window.location.href = mailtoLink;
    });
}
