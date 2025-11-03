// Funcionalidades generales de la aplicación
class MainApp {
    constructor() {
        this.init();
    }

    init() {
        this.bindGeneralEvents();
        this.checkUserProgress();
    }

    bindGeneralEvents() {
        // Navegación suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Efectos visuales adicionales
        this.addHoverEffects();
    }

    addHoverEffects() {
        // Efectos para tarjetas de menú
        document.addEventListener('mouseover', (e) => {
            if (e.target.classList.contains('menu-card')) {
                e.target.style.transform = 'translateY(-5px)';
            }
        });

        document.addEventListener('mouseout', (e) => {
            if (e.target.classList.contains('menu-card')) {
                e.target.style.transform = 'translateY(0)';
            }
        });
    }

    checkUserProgress() {
        // Verificar progreso del usuario si está logueado
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser && currentUser.progress) {
            this.displayWelcomeBackMessage(currentUser);
        }
    }

    displayWelcomeBackMessage(user) {
        // Mostrar mensaje de bienvenida personalizado
        const welcomeSection = document.querySelector('.welcome-section');
        const progressCount = Object.keys(user.progress || {}).length;
        
        if (progressCount > 0) {
            const welcomeMessage = document.createElement('div');
            welcomeMessage.className = 'welcome-back-message';
            welcomeMessage.innerHTML = `
                <p style="background: var(--success-color); color: white; padding: 10px; border-radius: 4px; margin-top: 10px;">
                    ¡Bienvenido de nuevo, ${user.name}! Tienes ${progressCount} lecciones en progreso.
                </p>
            `;
            welcomeSection.appendChild(welcomeMessage);
        }
    }
}

// Inicializar aplicación principal
document.addEventListener('DOMContentLoaded', () => {
    window.mainApp = new MainApp();
});