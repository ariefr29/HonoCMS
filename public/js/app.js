// Minimal App JS - using _hyperscript for most things

document.addEventListener("DOMContentLoaded", () => {
    console.log("HonoCMS App Loaded.");
    
    // Add event listener for HTMX specific errors if needed
    document.body.addEventListener('htmx:responseError', function (evt) {
        // Handle 401 Unauthorized for HTMX calls
        if(evt.detail.xhr.status === 401) {
            window.location.href = '/admin/login';
        }
    });
});
