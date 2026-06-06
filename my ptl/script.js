const toggleBtn = document.getElementById('themeToggle');
const icon = document.getElementById('themeIcon');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if(document.body.classList.contains('dark-mode')) {
        icon.classList.replace('bi-moon', 'bi-brightness-high');
    } else {
        icon.classList.replace('bi-brightness-high', 'bi-moon');
    }
});