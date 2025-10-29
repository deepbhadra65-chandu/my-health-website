// Wait for page to fully load
window.addEventListener('DOMContentLoaded', function() {
    
    // Get the elements
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    const logoVideo = document.getElementById('logo-video');
    
    // When video ends, hide splash and show main content
    logoVideo.addEventListener('ended', function() {
        splashScreen.style.display = 'none';
        mainContent.style.display = 'block';
    });
    
    // Backup: If video doesn't play, show content after 5 seconds
    setTimeout(function() {
        if (splashScreen.style.display !== 'none') {
            splashScreen.style.display = 'none';
            mainContent.style.display = 'block';
        }
    }, 5000);
});
