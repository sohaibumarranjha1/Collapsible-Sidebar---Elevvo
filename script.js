const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');
const mainContent = document.getElementById('mainContent');

toggleBtn.addEventListener('click', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.toggle('closed');
        mainContent.style.marginLeft = sidebar.classList.contains('closed') ? '70px' : '250px';
    } else {
        sidebar.classList.toggle('open');
    }
});
