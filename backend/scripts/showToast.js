/**
 * Loads a toast based on query parameters
 */
document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("deleted") === "true") {
        const toastElement = document.getElementById("deleteToast");
        if (toastElement) {
        const toast = new bootstrap.Toast(toastElement);
        toast.show();
        }
    }
    else if (params.get("update") === "true"){
        const toastElement = document.getElementById("updateToast");
        if (toastElement) {
        const toast = new bootstrap.Toast(toastElement);
        toast.show();
        } 
    }
});