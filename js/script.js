// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', () => {
    
    // Effet d'ombre sur la Navbar lors du défilement
    const navbar = document.querySelector('nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('shadow-lg', 'bg-slate-900/95');
        } else {
            navbar.classList.remove('shadow-lg', 'bg-slate-900/95');
        }
    });

    console.log("Portfolio chargé avec succès !");
});