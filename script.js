// JavaScript for sidebar toggle and category filtering

// Sidebar toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('show');
}

// Category filtering
const chips = document.querySelectorAll('.chip');
const videoCards = document.querySelectorAll('.video-card');

chips.forEach(chip => {
    chip.addEventListener('click', () => {
        // Remove active class from all chips
        chips.forEach(c => c.classList.remove('active'));
        // Add active class to clicked chip
        chip.classList.add('active');

        const category = chip.getAttribute('data-category');

        videoCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});