// Onsurity Rider Insurance - Main Script

// Check if page loaded successfully
document.addEventListener('DOMContentLoaded', function() {
    console.log('Onsurity Rider Insurance page loaded successfully');
    
    // Form validation can be added here
    const form = document.querySelector('.form-section iframe');
    if (form) {
        console.log('Form iframe loaded');
    }
});

// Error handling
window.addEventListener('error', function(event) {
    console.error('Error detected:', event.error);
});

// Log page performance
if (window.performance && window.performance.timing) {
    window.addEventListener('load', function() {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    });
}