// Sistema del mapa de idiomas
class LanguageMap {
    constructor() {
        this.languageData = {
            japanese: {
                name: "Japonés",
                flag: "🇯🇵",
                menu: [
                    { title: "Hiragana y Katakana", icon: "あ", description: "Aprende los silabarios básicos", link: "pages/japanese.html?section=alphabet" },
                    { title: "Kanji Básico", icon: "漢", description: "Caracteres esenciales para principiantes", link: "pages/japanese.html?section=kanji" },
                    { title: "Vocabulario Diario", icon: "🗣️", description: "Palabras y frases de uso común", link: "pages/japanese.html?section=vocabulary" },
                    { title: "Gramática", icon: "📚", description: "Estructuras gramaticales fundamentales", link: "pages/japanese.html?section=grammar" },
                    { title: "Práctica de Conversación", icon: "💬", description: "Diálogos y ejercicios de habla", link: "pages/japanese.html?section=conversation" },
                    { title: "Cultura Japonesa", icon: "🎌", description: "Aprende sobre tradiciones y costumbres", link: "pages/japanese.html?section=culture" }
                ]
            },
            korean: {
                name: "Coreano",
                flag: "🇰🇷",
                menu: [
                    { title: "Hangul", icon: "한", description: "Aprende el alfabeto coreano", link: "pages/korean.html?section=alphabet" },
                    { title: "Vocabulario Básico", icon: "🗣️", description: "Palabras y frases esenciales", link: "pages/korean.html?section=vocabulary" },
                    { title: "Gramática Coreana", icon: "📚", description: "Estructuras gramaticales fundamentales", link: "pages/korean.html?section=grammar" },
                    { title: "Pronunciación", icon: "🎤", description: "Mejora tu acento y entonación", link: "pages/korean.html?section=pronunciation" },
                    { title: "Diálogos Cotidianos", icon: "💬", description: "Conversaciones de la vida real", link: "pages/korean.html?section=conversation" },
                    { title: "Cultura Coreana", icon: "🎎", description: "Tradiciones y sociedad coreana", link: "pages/korean.html?section=culture" }
                ]
            },
            chinese: {
                name: "Chino Mandarín",
                flag: "🇨🇳",
                menu: [
                    { title: "Pinyin", icon: "拼", description: "Sistema de romanización", link: "pages/chinese.html?section=pinyin" },
                    { title: "Caracteres Básicos", icon: "汉", description: "Caracteres esenciales para principiantes", link: "pages/chinese.html?section=characters" },
                    { title: "Vocabulario", icon: "🗣️", description: "Palabras y frases de uso común", link: "pages/chinese.html?section=vocabulary" },
                    { title: "Gramática China", icon: "📚", description: "Estructuras gramaticales", link: "pages/chinese.html?section=grammar" },
                    { title: "Tonos", icon: "🎵", description: "Domina los 4 tonos del mandarín", link: "pages/chinese.html?section=tones" },
                    { title: "Cultura China", icon: "🐉", description: "Tradiciones milenarias", link: "pages/chinese.html?section=culture" }
                ]
            },
            french: {
                name: "Francés",
                flag: "🇫🇷",
                menu: [
                    { title: "Alfabeto y Pronunciación", icon: "🔤", description: "Sonidos y reglas de lectura", link: "pages/french.html?section=alphabet" },
                    { title: "Vocabulario Básico", icon: "🗣️", description: "Palabras y frases esenciales", link: "pages/french.html?section=vocabulary" },
                    { title: "Gramática Francesa", icon: "📚", description: "Conjugaciones y estructuras", link: "pages/french.html?section=grammar" },
                    { title: "Conversación", icon: "💬", description: "Diálogos prácticos", link: "pages/french.html?section=conversation" },
                    { title: "Cultura Francesa", icon: "🥐", description: "Arte, gastronomía y más", link: "pages/french.html?section=culture" },
                    { title: "Expresiones Idiomáticas", icon: "💡", description: "Frases hechas y modismos", link: "pages/french.html?section=expressions" }
                ]
            },
            english: {
                name: "Inglés",
                flag: "🇬🇧",
                menu: [
                    { title: "Vocabulario Esencial", icon: "📖", description: "Palabras y frases básicas", link: "pages/english.html?section=vocabulary" },
                    { title: "Gramática Inglesa", icon: "📚", description: "Estructuras y reglas gramaticales", link: "pages/english.html?section=grammar" },
                    { title: "Pronunciación", icon: "🎤", description: "Sonidos y acento inglés", link: "pages/english.html?section=pronunciation" },
                    { title: "Conversación", icon: "💬", description: "Diálogos y práctica oral", link: "pages/english.html?section=conversation" },
                    { title: "Comprensión Auditiva", icon: "👂", description: "Ejercicios de escucha", link: "pages/english.html?section=listening" },
                    { title: "Cultura Anglosajona", icon: "🎭", description: "Tradiciones de países de habla inglesa", link: "pages/english.html?section=culture" }
                ]
            }
        };
        
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const countries = document.querySelectorAll('.country');
        
        countries.forEach(country => {
            country.addEventListener('click', () => {
                const lang = country.getAttribute('data-lang');
                this.showLanguageContent(lang);
            });
        });
    }

    showLanguageContent(lang) {
        const data = this.languageData[lang];
        const languageContent = document.getElementById('language-content');
        
        let menuHTML = '';
        data.menu.forEach(item => {
            menuHTML += `
                <a href="${item.link}" class="menu-card">
                    <div class="menu-icon">${item.icon}</div>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </a>
            `;
        });
        
        languageContent.innerHTML = `
            <div class="language-header">
                <div class="language-flag">${data.flag}</div>
                <h2 class="language-title">Aprende ${data.name}</h2>
            </div>
            <p>Selecciona una categoría para comenzar tu aprendizaje:</p>
            <div class="language-menu">
                ${menuHTML}
            </div>
            <button class="back-button" id="back-to-map">Volver al Mapa</button>
        `;
        
        languageContent.style.display = 'block';
        
        // Desplazar suavemente al contenido del idioma
        languageContent.scrollIntoView({ behavior: 'smooth' });
        
        // Manejar el botón de volver
        document.getElementById('back-to-map').addEventListener('click', () => {
            languageContent.style.display = 'none';
        });
    }
}

// Inicializar mapa de idiomas cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    window.languageMap = new LanguageMap();
});