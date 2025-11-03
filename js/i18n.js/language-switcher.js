class LanguageSwitcher {
    constructor() {
        this.i18n = window.i18n;
        this.init();
    }

    init() {
        this.renderLanguageSelector();
        this.bindEvents();
        this.updateActiveLanguage();
    }

    // Renderizar selector en el header
    renderLanguageSelector() {
        const existingSelector = document.querySelector('.language-selector');
        if (existingSelector) return;

        const headerRight = document.querySelector('.header-right') || this.createHeaderRight();
        const selectorHTML = this.getSelectorHTML();
        
        headerRight.insertAdjacentHTML('afterbegin', selectorHTML);
    }

    // Crear contenedor header-right si no existe
    createHeaderRight() {
        const headerContent = document.querySelector('.header-content');
        const headerRight = document.createElement('div');
        headerRight.className = 'header-right';
        
        // Mover auth-buttons dentro de header-right
        const authButtons = document.querySelector('.auth-buttons');
        if (authButtons) {
            headerRight.appendChild(authButtons);
        }
        
        headerContent.appendChild(headerRight);
        return headerRight;
    }

    // HTML del selector
    getSelectorHTML() {
        const languages = this.i18n.getAvailableLanguages();
        const currentLang = this.i18n.getCurrentLanguage();
        
        return `
            <div class="language-selector">
                <button class="language-button" data-i18n="language.current">
                    <span class="flag">${this.i18n.getFlagEmoji(currentLang)}</span>
                    <span class="language-name">${this.i18n.t(`languages.${currentLang}`)}</span>
                    <span class="dropdown-arrow">▼</span>
                </button>
                <div class="language-dropdown">
                    ${languages.map(lang => `
                        <div class="language-option ${lang.code === currentLang ? 'active' : ''}" 
                             data-lang="${lang.code}">
                            <span class="flag">${lang.flag}</span>
                            <span class="language-name">${lang.name}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // Vincular eventos
    bindEvents() {
        document.addEventListener('click', (e) => {
            const button = e.target.closest('.language-button');
            const option = e.target.closest('.language-option');
            
            if (button) {
                this.toggleDropdown();
            } else if (option) {
                this.changeLanguage(option.dataset.lang);
            } else {
                this.closeDropdown();
            }
        });
    }

    // Alternar dropdown
    toggleDropdown() {
        const dropdown = document.querySelector('.language-dropdown');
        dropdown.classList.toggle('show');
    }

    // Cerrar dropdown
    closeDropdown() {
        const dropdown = document.querySelector('.language-dropdown');
        dropdown.classList.remove('show');
    }

    // Cambiar idioma
    changeLanguage(langCode) {
        if (this.i18n.changeLanguage(langCode)) {
            this.updateActiveLanguage();
            this.closeDropdown();
            
            // Mostrar notificación de cambio
            this.showLanguageChangeNotification(langCode);
        }
    }

    // Actualizar lenguaje activo en la UI
    updateActiveLanguage() {
        const currentLang = this.i18n.getCurrentLanguage();
        const options = document.querySelectorAll('.language-option');
        const button = document.querySelector('.language-button');
        
        // Actualizar opciones
        options.forEach(option => {
            option.classList.toggle('active', option.dataset.lang === currentLang);
        });
        
        // Actualizar botón
        if (button) {
            const flag = button.querySelector('.flag');
            const name = button.querySelector('.language-name');
            
            flag.textContent = this.i18n.getFlagEmoji(currentLang);
            name.textContent = this.i18n.t(`languages.${currentLang}`);
        }
    }

    // Mostrar notificación de cambio
    showLanguageChangeNotification(langCode) {
        const messages = {
            es: "Idioma cambiado a Español",
            en: "Language changed to English", 
            fr: "Langue changée en Français",
            ja: "言語を日本語に変更しました",
            ko: "언어가 한국어로 변경되었습니다",
            zh: "语言已更改为中文"
        };
        
        // Usar el nuevo sistema de traducción
        const message = this.i18n.t('messages.languageChanged', { 
            language: this.i18n.t(`languages.${langCode}`) 
        });
        
        this.showNotification(message);
    }

    // Mostrar notificación temporal
    showNotification(message) {
        // Implementar sistema de notificaciones
        console.log('Language changed:', message);
    }
}