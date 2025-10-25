// Basic JavaScript for functionality demonstration
document.addEventListener('DOMContentLoaded', function() {
    const ctaButton = document.getElementById('cta-button');

    // Add an event listener to the CTA button
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // A simple alert to show functionality
            alert('CTA Button Clicked! Now linking to the About page...');
            // In a real site, you might change the window location
            // window.location.href = 'about.html';
        });
    }

    // You can add more complex functionality here, like a menu toggle,
    // form validation, or a simple animation.
});