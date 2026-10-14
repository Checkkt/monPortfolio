// Gestion de l'impression et du téléchargement en PDF
document.addEventListener('DOMContentLoaded', () => {
    const printBtn = document.getElementById('printBtn');
    
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
});