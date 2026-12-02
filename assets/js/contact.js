document.getElementById('contact-form').addEventListener('submit', async function (e) {
    e.preventDefault();

    const isFrench = document.documentElement.lang === 'fr';
    const text = isFrench
        ? { sending: 'Envoi en cours…', sent: 'Message envoyé\u00a0! Merci.', error: 'Une erreur est survenue. Veuillez réessayer.' }
        : { sending: 'Sending...', sent: 'Message sent! Thank you.', error: 'Something went wrong. Please try again.' };

    const form = e.target;
    const status = document.getElementById('contact-status');
    const button = form.querySelector('button');

    button.disabled = true;
    status.textContent = text.sending;
    status.className = '';

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: new FormData(form),
        });
        const result = await response.json();

        if (result.success) {
            status.textContent = text.sent;
            status.className = 'success';
            form.reset();
        } else {
            status.textContent = text.error;
            status.className = 'error';
        }
    } catch (error) {
        status.textContent = text.error;
        status.className = 'error';
    } finally {
        button.disabled = false;
    }
});
