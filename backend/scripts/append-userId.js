/**
 * appends userId as a query parameter
 */
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const userId = params.get('userId'); 

    if (userId) {
        // Update all nav links
        document.querySelectorAll('a.nav-link').forEach(link => {
            const url = new URL(link.href, window.location.origin);
            url.searchParams.set('userId', userId);
            link.href = url.toString();
        });

        // Update all other links
        document.querySelectorAll('a').forEach(link => {
            const url = new URL(link.href, window.location.origin);
            url.searchParams.set('userId', userId);
            link.href = url.toString();
        });

        // Update all forms
        document.querySelectorAll("form").forEach(form => {
            const action = form.getAttribute("action");
            if (!action.includes("userId=")) {
                const separator = action.includes("?") ? "&" : "?";
                form.setAttribute("action", action + separator + "userId=" + encodeURIComponent(userId));
            }
        });

        // Show logout form if it exists
        const logoutForm = document.getElementById('logoutForm');
        if (logoutForm) logoutForm.style.display = 'inline';
    } else {
        const logoutForm = document.getElementById('logoutForm');
        if (logoutForm) logoutForm.style.display = 'none';
    }
});
