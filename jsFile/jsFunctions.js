// Toggle Mobile Navigation Menu
function toggleMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('open');
}

// Handle Form Submission Alerts
function handleFormSubmit(event, formName) {
    event.preventDefault();
    alert(formName + ' submitted successfully!');
}

// Ensure the menu handles resize correctly
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        document.getElementById('nav-menu').classList.remove('open');
    }
});
