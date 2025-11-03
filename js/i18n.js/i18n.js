class I18n {
    constructor() {
        this.currentLang = this.getSavedLanguage() || 'es';
        this.translations = translations;
        this.observers = [];
    }

    // Obtener idioma guardado
    getSavedLanguage() {
        return localStorage.getItem('preferredLanguage');
    }

    // Guardar preferencia de idioma
    saveLanguage(lang) {
        localStorage.setItem('preferredLanguage', lang);
    }

    // Cambiar idioma
    changeLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            this.saveLanguage(lang);
            this.notifyObservers();
            this.updatePage();
            return true;
        }
        return false;
    }

    // Obtener traducción
    t(key, params = {}) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];
        
        for (const k of keys) {
            value = value?.[k];
        }
        
        // Si no encuentra la traducción, devuelve el key o una en español
        if (value === undefined) {
            console.warn(`Translation missing for key: ${key} in language: ${this.currentLang}`);
            
            // Intentar en español como fallback
            value = this.translations.es;
            for (const k of keys) {
                value = value?.[k];
            }
            
            return value || key;
        }
        
        // Reemplazar parámetros
        if (typeof value === 'string') {
            return value.replace(/{(\w+)}/g, (match, param) => {
                return params[param] !== undefined ? params[param] : match;
            });
        }
        
        return value;
    }

    // Sistema de observadores para componentes reactivos
    addObserver(callback) {
        this.observers.push(callback);
    }

    removeObserver(callback) {
        this.observers = this.observers.filter(obs => obs !== callback);
    }

    notifyObservers() {
        this.observers.forEach(callback => callback(this.currentLang));
    }

    // Actualizar toda la página
    updatePage() {
        this.updateStaticTexts();
        this.updateDynamicContent();
        this.updateMetaTags();
        this.updateDirection();
    }

    // Actualizar textos estáticos
    updateStaticTexts() {
        // Seleccionar todos los elementos con data-i18n attribute
        const elements = document.querySelectorAll('[data-i18n]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const params = this.getParamsFromElement(element);
            
            // Preservar HTML si es necesario
            if (element.hasAttribute('data-i18n-html')) {
                element.innerHTML = this.t(key, params);
            } else {
                element.textContent = this.t(key, params);
            }
            
            // Actualizar placeholders en inputs
            if (element.placeholder) {
                element.placeholder = this.t(key, params);
            }
            
            // Actualizar titles y alt texts
            if (element.title) {
                element.title = this.t(key, params);
            }
        });
    }

    // Obtener parámetros de elementos data-i18n-params
    getParamsFromElement(element) {
        const params = {};
        const paramAttr = element.getAttribute('data-i18n-params');
        
        if (paramAttr) {
            try {
                return JSON.parse(paramAttr);
            } catch (e) {
                console.error('Error parsing i18n params:', e);
            }
        }
        
        return params;
    }

    // Actualizar contenido dinámico (como el del usuario logueado)
    updateDynamicContent() {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (user) {
            const welcomeElement = document.querySelector('[data-i18n="header.welcome"]');
            if (welcomeElement) {
                welcomeElement.textContent = this.t('header.welcome', { name: user.name });
            }
        }
    }

    // Actualizar meta tags para SEO
    updateMetaTags() {
        // Actualizar lang attribute
        document.documentElement.lang = this.currentLang;
        
        // Actualizar title y description dinámicamente
        const pageTitle = this.getPageTitle();
        if (pageTitle) {
            document.title = pageTitle;
        }
        
        // Actualizar meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.content = this.t('meta.description') || metaDescription.content;
        }
    }

    // Obtener título de página según la ruta
    getPageTitle() {
        const path = window.location.pathname;
        const pageTitles = {
            '/': 'home.title',
            '/methods': 'methods.title',
            '/resources': 'resources.title',
            '/community': 'community.title'
        };
        
        const key = pageTitles[path] || 'home.title';
        return this.t(key) + ' - LinguaWorld';
    }

    // Actualizar dirección del texto (para árabe, hebreo, etc.)
    updateDirection() {
        const rtlLanguages = ['ar', 'he', 'fa'];
        document.documentElement.dir = rtlLanguages.includes(this.currentLang) ? 'rtl' : 'ltr';
    }

    // Obtener idioma actual
    getCurrentLanguage() {
        return this.currentLang;
    }

    // Obtener lista de idiomas disponibles
    getAvailableLanguages() {
        return Object.keys(this.translations).map(code => ({
            code,
            name: this.translations[code].languages?.self || code,
            flag: this.getFlagEmoji(code)
        }));
    }

    // Obtener emoji de bandera
    getFlagEmoji(langCode) {
        const flagMap = {
            'es': '🇪🇸',
            'en': '🇺🇸', 
            'fr': '🇫🇷',
            'ja': '🇯🇵',
            'ko': '🇰🇷',
            'zh': '🇨🇳'
        };
        return flagMap[langCode] || '🏳️';
    }
}

// Crear instancia global
window.i18n = new I18n();