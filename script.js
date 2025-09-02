// Tab navigation
const tabs = document.querySelectorAll('#nav-tabs li');
const sections = document.querySelectorAll('main section');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs and sections
        tabs.forEach(t => t.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        // Add active to clicked tab and corresponding section
        tab.classList.add('active');
        const activeSection = document.getElementById(tab.dataset.tab);
        activeSection.classList.add('active');
    });
});

// Contact form submission (fake)
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simple validation done by HTML5

    // Simulate sending
    formMessage.textContent = `Thank you, ${form.name.value}! Your message has been sent.`;

    // Clear the form
    form.reset();
});
