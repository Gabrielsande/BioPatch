document.addEventListener("DOMContentLoaded", function() {

    // =========================
    // MENU MOBILE (abrir/fechar)
    // =========================
    const mobileBtn = document.getElementById('mobile_btn');
    const mobileMenu = document.getElementById('mobile_menu');

    mobileBtn.addEventListener('click', function(event) {
        event.stopPropagation(); // evita fechar imediatamente
        mobileMenu.classList.toggle('active');
    });

    // Fecha menu ao clicar fora
    document.addEventListener('click', function(event) {
        if (!mobileMenu.contains(event.target) && !mobileBtn.contains(event.target)) {
            mobileMenu.classList.remove('active');
        }
    });

    // Itens do menu mobile
    const mobileMenuItems = document.querySelectorAll('#mobile_nav_list .nav-item');
    mobileMenuItems.forEach(item => {
        item.addEventListener('click', () => {
            mobileMenuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            mobileMenu.classList.remove('active'); // fecha menu ao clicar
        });
    });

    // =========================
    // MENU DESKTOP (itens ativos)
    // =========================
    const menuItems = document.querySelectorAll('#as .nav-item');
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // =========================
    // DEPOIMENTOS "VER MAIS"
    // =========================
    const testimonialsButton = document.querySelector("#testimonials .btn-default");
    const hiddenFeedbacks = document.querySelectorAll(".hidden-feedback");
    let showing = false;

    if (testimonialsButton) {
        testimonialsButton.addEventListener("click", function() {
            hiddenFeedbacks.forEach(feedback => {
                if (showing) {
                    feedback.classList.remove("show");
                    setTimeout(() => feedback.style.display = "none", 400);
                } else {
                    feedback.style.display = "flex";
                    setTimeout(() => feedback.classList.add("show"), 10);
                }
            });
            testimonialsButton.textContent = showing ? "Ver mais depoimentos" : "Ver menos depoimentos";
            showing = !showing;
        });
    }
});
