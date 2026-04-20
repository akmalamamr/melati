// Simple script to add interactivity
document.addEventListener('DOMContentLoaded', function() {
    const hearts = document.querySelectorAll('.hearts span');
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            this.style.transform = 'scale(1.5)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
        });
    });
});